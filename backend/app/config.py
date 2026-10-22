"""
SignBridge Backend Configuration.
Centralizes all configurable settings for the application.
"""

import os
from pathlib import Path


# Base directories
BASE_DIR = Path(__file__).resolve().parent.parent.parent  # project root (Innotech/)
ARTIFACTS_DIR = BASE_DIR / "artifacts"

# Model settings
MODEL_PATH = ARTIFACTS_DIR / "model.pth"
CLASS_MAPPING_PATH = ARTIFACTS_DIR / "class_mapping.json"
MODEL_VERSION = "mobilenetv2-isl-v1"

# Image preprocessing settings — MUST match Colab training exactly
IMAGE_SIZE = 224  # MobileNetV2 expects 224x224
NORMALIZE_MEAN = [0.485, 0.456, 0.406]  # ImageNet mean
NORMALIZE_STD = [0.229, 0.224, 0.225]   # ImageNet std

# Upload limits
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB
ALLOWED_MIME_TYPES = {"image/jpeg", "image/png", "image/webp", "image/bmp"}

# CORS
FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")

# Confidence threshold — below this, suggest retry
CONFIDENCE_THRESHOLD = 0.5
