"""
SignBridge Model Service.

Handles loading the trained MobileNetV2 model and class mapping,
and running inference on preprocessed image tensors.
"""

import json
import logging
import torch
import torch.nn.functional as F
from torchvision import models
from typing import Optional, Dict, Tuple

from app.config import MODEL_PATH, CLASS_MAPPING_PATH, MODEL_VERSION, CONFIDENCE_THRESHOLD

logger = logging.getLogger(__name__)


class ModelService:
    """Manages the trained sign language classification model."""

    def __init__(self):
        self.model: Optional[torch.nn.Module] = None
        self.class_mapping: Optional[Dict[int, str]] = None
        self.model_ready: bool = False
        self.model_version: str = MODEL_VERSION

    def load_model(self) -> bool:
        """
        Loads the trained model and class mapping from the artifacts directory.

        Returns:
            True if loading succeeded, False otherwise.
        """
        # Check if artifact files exist
        if not MODEL_PATH.exists():
            logger.warning(f"Model file not found at {MODEL_PATH}. "
                         f"Run the Colab training notebook and place model.pth in artifacts/")
            self.model_ready = False
            return False

        if not CLASS_MAPPING_PATH.exists():
            logger.warning(f"Class mapping not found at {CLASS_MAPPING_PATH}. "
                         f"Run the Colab training notebook and place class_mapping.json in artifacts/")
            self.model_ready = False
            return False

        try:
            # Load class mapping
            with open(CLASS_MAPPING_PATH, "r") as f:
                raw_mapping = json.load(f)

            # Convert string keys to int (JSON keys are always strings)
            self.class_mapping = {int(k): v for k, v in raw_mapping.items()}
            num_classes = len(self.class_mapping)
            logger.info(f"Loaded class mapping with {num_classes} classes: "
                       f"{list(self.class_mapping.values())}")

            # Build the same model architecture as training
            model = models.mobilenet_v2(weights=None)
            # Replace classifier head to match training
            model.classifier[1] = torch.nn.Linear(
                model.last_channel, num_classes
            )

            # Load trained weights
            state_dict = torch.load(MODEL_PATH, map_location="cpu", weights_only=True)
            model.load_state_dict(state_dict)
            model.eval()  # Set to evaluation mode

            self.model = model
            self.model_ready = True
            logger.info("Model loaded successfully and ready for inference.")
            return True

        except Exception as e:
            logger.error(f"Failed to load model: {e}")
            self.model_ready = False
            return False

    def predict(self, image_tensor: torch.Tensor) -> Tuple[str, float, str, list]:
        """
        Runs inference on a preprocessed image tensor.

        Args:
            image_tensor: Tensor of shape [1, 3, 224, 224].

        Returns:
            Tuple of (predicted_label, confidence_score, score_type, top_candidates).

        Raises:
            RuntimeError: If the model is not loaded.
        """
        if not self.model_ready or self.model is None:
            raise RuntimeError("Model is not loaded.")

        with torch.no_grad():
            outputs = self.model(image_tensor)
            probabilities = F.softmax(outputs, dim=1)
            confidence, predicted_idx = torch.max(probabilities, dim=1)

            predicted_label = self.class_mapping.get(
                predicted_idx.item(), "UNKNOWN"
            )
            confidence_value = round(confidence.item(), 4)

            # Since we use softmax, this is a model probability
            score_type = "model_probability"

            # Top-3 candidates for transparency and alternative ranking
            k = min(3, len(self.class_mapping))
            top_k_probs, top_k_indices = torch.topk(probabilities, k=k, dim=1)
            top_candidates = []
            for p, idx in zip(top_k_probs[0], top_k_indices[0]):
                top_candidates.append({
                    "label": self.class_mapping.get(idx.item(), "UNKNOWN"),
                    "score": round(p.item(), 4),
                })

            return predicted_label, confidence_value, score_type, top_candidates

    def get_classes(self):
        """Returns the list of supported classes from the loaded mapping."""
        if self.class_mapping is None:
            return []
        return [
            {"label": label, "display_name": label}
            for label in sorted(self.class_mapping.values())
        ]

    def is_low_confidence(self, score: float) -> bool:
        """Checks if a prediction score is below the confidence threshold."""
        return score < CONFIDENCE_THRESHOLD


# Singleton instance
model_service = ModelService()
