"""
SignBridge API Routes.

Endpoints:
  - GET  /api/health   — Service health and model status
  - GET  /api/classes  — List supported sign language classes
  - POST /api/predict  — Predict sign from uploaded image
"""

import logging
from fastapi import APIRouter, UploadFile, File
from fastapi.responses import JSONResponse

from app.config import MAX_FILE_SIZE, ALLOWED_MIME_TYPES
from app.schemas import (
    HealthResponse, ClassesResponse, PredictionResponse,
    ErrorResponse, ErrorDetail, ClassInfo, CandidateScore,
)
from app.services.model_service import model_service
from app.services.preprocessing import preprocess_image

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api")


@router.get("/health", response_model=HealthResponse)
async def health_check():
    """Returns service status and whether the model is loaded."""
    return HealthResponse(
        status="ok",
        model_ready=model_service.model_ready,
        model_version=model_service.model_version,
    )


@router.get("/classes", response_model=ClassesResponse)
async def get_classes():
    """Returns the supported class labels from the verified label mapping."""
    classes = model_service.get_classes()
    if not classes:
        return JSONResponse(
            status_code=503,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="MODEL_NOT_READY",
                    message="Model is not loaded. Please add model artifacts to the artifacts/ directory.",
                )
            ).model_dump(),
        )
    return ClassesResponse(
        classes=[ClassInfo(**c) for c in classes]
    )


@router.post("/predict")
async def predict_sign(file: UploadFile = File(...)):
    """
    Accepts one image upload and returns the predicted sign class.
    
    The image must be a valid JPEG, PNG, WebP, or BMP file under 10 MB.
    """
    # Check if model is ready
    if not model_service.model_ready:
        return JSONResponse(
            status_code=503,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="MODEL_NOT_READY",
                    message="Model is not loaded. Please run the Colab training notebook and add artifacts.",
                )
            ).model_dump(),
        )

    # Validate MIME type
    if file.content_type not in ALLOWED_MIME_TYPES:
        return JSONResponse(
            status_code=400,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="INVALID_IMAGE_TYPE",
                    message=f"Unsupported image type '{file.content_type}'. "
                           f"Please upload a JPEG, PNG, WebP, or BMP image.",
                )
            ).model_dump(),
        )

    # Read file bytes
    try:
        image_bytes = await file.read()
    except Exception:
        return JSONResponse(
            status_code=400,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="READ_ERROR",
                    message="Could not read the uploaded file.",
                )
            ).model_dump(),
        )

    # Validate file size
    if len(image_bytes) == 0:
        return JSONResponse(
            status_code=400,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="EMPTY_FILE",
                    message="The uploaded file is empty. Please capture a valid image.",
                )
            ).model_dump(),
        )

    if len(image_bytes) > MAX_FILE_SIZE:
        return JSONResponse(
            status_code=413,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="FILE_TOO_LARGE",
                    message=f"File exceeds the maximum size of {MAX_FILE_SIZE // (1024*1024)} MB.",
                )
            ).model_dump(),
        )

    # Preprocess the image
    try:
        image_tensor = preprocess_image(image_bytes)
    except ValueError as e:
        return JSONResponse(
            status_code=400,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="INVALID_IMAGE",
                    message=str(e),
                )
            ).model_dump(),
        )

    # Run inference
    try:
        label, score, score_type, top_candidates = model_service.predict(image_tensor)
    except RuntimeError as e:
        logger.error(f"Prediction failed: {e}")
        return JSONResponse(
            status_code=503,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="PREDICTION_FAILED",
                    message="Model prediction failed. Please try again.",
                )
            ).model_dump(),
        )
    except Exception as e:
        logger.error(f"Unexpected error during prediction: {e}")
        return JSONResponse(
            status_code=500,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="INTERNAL_ERROR",
                    message="An unexpected error occurred. Please try again.",
                )
            ).model_dump(),
        )

    # Build response message
    if model_service.is_low_confidence(score):
        message = (
            f"Low confidence prediction ({score:.0%}). "
            "Ensure good lighting and keep hand aligned inside the guide box."
        )
    else:
        message = "Prediction completed"

    return PredictionResponse(
        label=label,
        score=score,
        score_type=score_type,
        message=message,
        model_version=model_service.model_version,
        candidates=[CandidateScore(**c) for c in top_candidates],
    )
