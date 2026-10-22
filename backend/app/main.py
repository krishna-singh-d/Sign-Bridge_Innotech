"""
SignBridge FastAPI Application.

Main entry point for the backend server.
Loads the model at startup and configures CORS for the local frontend.
"""

import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import FRONTEND_ORIGIN
from app.routes.predict import router as predict_router
from app.services.model_service import model_service

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan — loads the model once at startup."""
    logger.info("SignBridge backend starting up...")
    success = model_service.load_model()
    if success:
        logger.info("Model loaded and ready for inference.")
    else:
        logger.warning(
            "Model not loaded. The server will start but predictions will be unavailable. "
            "Run the Colab training notebook and place model.pth + class_mapping.json in artifacts/"
        )
    yield
    logger.info("SignBridge backend shutting down.")


app = FastAPI(
    title="SignBridge API",
    description="AI-Powered Sign Language Learning Companion — Inference API",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS — allow local frontend access across standard ports
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        FRONTEND_ORIGIN,
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(predict_router)


@app.get("/")
async def root():
    """Root endpoint — redirect to API docs."""
    return {
        "name": "SignBridge API",
        "docs": "/docs",
        "health": "/api/health",
    }
