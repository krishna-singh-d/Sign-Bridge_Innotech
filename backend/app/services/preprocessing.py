"""
SignBridge Shared Preprocessing Pipeline.

CRITICAL: These transforms MUST exactly match the training transforms
defined in the Colab notebook. Any mismatch will cause incorrect predictions.

Training transforms (in Colab):
  - Resize to 224x224
  - ToTensor (scales [0,255] → [0,1])
  - Normalize with ImageNet mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]

Inference transforms (here):
  - Same as above, applied to PIL Image from uploaded bytes.
"""

import io
from PIL import Image, ImageOps
import torch
from torchvision import transforms
from app.config import IMAGE_SIZE, NORMALIZE_MEAN, NORMALIZE_STD


def get_inference_transform():
    """
    Returns the torchvision transform pipeline for inference.
    Matches the validation/test transforms used during training.
    """
    return transforms.Compose([
        transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
        transforms.ToTensor(),
        transforms.Normalize(mean=NORMALIZE_MEAN, std=NORMALIZE_STD),
    ])


def preprocess_image(image_bytes: bytes) -> torch.Tensor:
    """
    Preprocesses raw image bytes into a model-ready tensor with adaptive
    lighting normalization and smart subject framing.

    Args:
        image_bytes: Raw bytes of the uploaded image file.

    Returns:
        A tensor of shape [1, 3, 224, 224] ready for model inference.

    Raises:
        ValueError: If the image cannot be decoded or is invalid.
    """
    try:
        image = Image.open(io.BytesIO(image_bytes))
    except Exception:
        raise ValueError("Cannot decode image. The file may be corrupt or not a valid image.")

    # Convert to RGB (handles RGBA, grayscale, palette images)
    if image.mode != "RGB":
        image = image.convert("RGB")

    # Verify the image has actual content
    if image.size[0] < 1 or image.size[1] < 1:
        raise ValueError("Image has invalid dimensions.")

    # Smart Lighting & Contrast Normalization:
    # Normalizes low contrast, harsh backlights, or dim indoor webcam rooms
    try:
        image = ImageOps.autocontrast(image, cutoff=0.5)
    except Exception:
        pass

    # If the image is distinctly rectangular (e.g., 4:3 or 16:9 full frame uploads),
    # center-crop to a square before resizing so hand features aren't distorted
    width, height = image.size
    aspect_ratio = width / height
    if aspect_ratio > 1.25 or aspect_ratio < 0.8:
        min_dim = min(width, height)
        left = (width - min_dim) // 2
        top = (height - min_dim) // 2
        image = image.crop((left, top, left + min_dim, top + min_dim))

    transform = get_inference_transform()
    tensor = transform(image)

    # Add batch dimension: [3, 224, 224] → [1, 3, 224, 224]
    return tensor.unsqueeze(0)

