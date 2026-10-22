"""
SignBridge API Schemas.
Pydantic models for request/response validation.
"""

from pydantic import BaseModel
from typing import List


class HealthResponse(BaseModel):
    """Health check response."""
    status: str
    model_ready: bool
    model_version: str


class ClassInfo(BaseModel):
    """Single class information."""
    label: str
    display_name: str


class ClassesResponse(BaseModel):
    """Supported classes response."""
    classes: List[ClassInfo]


class CandidateScore(BaseModel):
    """Alternative candidate score."""
    label: str
    score: float


class PredictionResponse(BaseModel):
    """Successful prediction response."""
    label: str
    score: float
    score_type: str  # "model_probability" if softmax, "model_score" otherwise
    message: str
    model_version: str
    candidates: List[CandidateScore] = []


class ErrorDetail(BaseModel):
    """Error detail structure."""
    code: str
    message: str


class ErrorResponse(BaseModel):
    """Error response wrapper."""
    error: ErrorDetail
