"""
SignBridge FastAPI Application.

Main entry point for the backend server.
Loads the model at startup and configures CORS for the local frontend.
"""

import logging
import os
from contextlib import asynccontextmanager
from pathlib import Path
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from app.config import FRONTEND_ORIGIN, BASE_DIR
from app.routes.predict import router as predict_router
from app.services.model_service import model_service

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

DIST_DIR = BASE_DIR / "frontend" / "dist"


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

# CORS configuration
allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
if FRONTEND_ORIGIN and FRONTEND_ORIGIN not in allowed_origins:
    allowed_origins.append(FRONTEND_ORIGIN)

env_origins = os.getenv("ALLOWED_ORIGINS", "")
if env_origins:
    for origin in env_origins.split(","):
        s = origin.strip()
        if s and s not in allowed_origins:
            allowed_origins.append(s)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r"https://.*" if os.getenv("ALLOW_ALL_HTTPS", "true").lower() == "true" else None,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routes (must be before catch-all SPA route)
app.include_router(predict_router)

# Mount static asset directories if frontend build exists
if DIST_DIR.exists():
    assets_dir = DIST_DIR / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")
    signs_dir = DIST_DIR / "signs"
    if signs_dir.exists():
        app.mount("/signs", StaticFiles(directory=str(signs_dir)), name="signs")


@app.get("/")
async def root(request: Request):
    """
    Root endpoint.
    Returns index.html when a browser requests HTML,
    or returns API metadata for test clients and API consumers.
    """
    accept = request.headers.get("accept", "")
    index_file = DIST_DIR / "index.html"
    if "text/html" in accept and index_file.exists():
        return FileResponse(str(index_file))
    return {
        "name": "SignBridge API",
        "docs": "/docs",
        "health": "/api/health",
    }


@app.get("/{full_path:path}")
async def serve_spa_route(full_path: str):
    """Fallback handler for SPA client-side routes and static files."""
    if full_path.startswith("api/") or full_path in ("docs", "redoc", "openapi.json"):
        raise HTTPException(status_code=404, detail="API route not found")

    target_file = DIST_DIR / full_path
    if target_file.is_file():
        return FileResponse(str(target_file))

    index_file = DIST_DIR / "index.html"
    if index_file.exists():
        return FileResponse(str(index_file))

    raise HTTPException(status_code=404, detail="Not found")

