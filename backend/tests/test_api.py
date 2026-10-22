"""
SignBridge API Tests.

Tests for health, classes, and predict endpoints.
Run with: python -m pytest backend/tests/ -v
"""

import pytest
from fastapi.testclient import TestClient
from app.main import app


@pytest.fixture
def client():
    """Create a test client with lifespan context."""
    with TestClient(app) as test_client:
        yield test_client


class TestHealthEndpoint:
    """Tests for GET /api/health."""

    def test_health_returns_ok(self, client):
        response = client.get("/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"
        assert "model_ready" in data
        assert "model_version" in data

    def test_health_reports_model_status(self, client):
        response = client.get("/api/health")
        data = response.json()
        # model_ready depends on whether artifacts are present
        assert isinstance(data["model_ready"], bool)


class TestClassesEndpoint:
    """Tests for GET /api/classes."""

    def test_classes_endpoint_exists(self, client):
        response = client.get("/api/classes")
        # Either 200 with classes or 503 if model not loaded
        assert response.status_code in [200, 503]

    def test_classes_returns_all_26_classes_when_ready(self, client):
        """Verifies all 26 alphabet classes are returned when model is loaded."""
        from app.services.model_service import model_service
        if model_service.model_ready:
            response = client.get("/api/classes")
            assert response.status_code == 200
            data = response.json()
            assert len(data["classes"]) == 26
            labels = [c["label"] for c in data["classes"]]
            expected = [chr(i) for i in range(ord("A"), ord("Z") + 1)]
            assert labels == expected


class TestPredictEndpoint:
    """Tests for POST /api/predict."""

    def test_predict_requires_file(self, client):
        response = client.post("/api/predict")
        assert response.status_code == 422  # Missing required field

    def test_predict_rejects_empty_file(self, client):
        response = client.post(
            "/api/predict",
            files={"file": ("empty.jpg", b"", "image/jpeg")},
        )
        # Should be 400 (empty file) or 503 (model not ready)
        assert response.status_code in [400, 503]

    def test_predict_rejects_invalid_mime(self, client):
        response = client.post(
            "/api/predict",
            files={"file": ("test.txt", b"not an image", "text/plain")},
        )
        # Should be 400 (invalid type) or 503 (model not ready)
        assert response.status_code in [400, 503]

    def test_predict_rejects_corrupt_image(self, client):
        response = client.post(
            "/api/predict",
            files={"file": ("bad.jpg", b"not real jpeg data", "image/jpeg")},
        )
        # Should be 400 (corrupt) or 503 (model not ready)
        assert response.status_code in [400, 503]

    def test_predict_response_shape_on_model_not_ready(self, client):
        """When model is not loaded, predict should return 503 with error schema."""
        from app.services.model_service import model_service
        if not model_service.model_ready:
            response = client.post(
                "/api/predict",
                files={"file": ("test.jpg", b"\xff\xd8\xff\xe0" + b"\x00" * 100, "image/jpeg")},
            )
            assert response.status_code == 503
            data = response.json()
            assert "error" in data
            assert "code" in data["error"]
            assert "message" in data["error"]

    def test_predict_success_when_model_ready(self, client):
        """When model is loaded, predict should return 200 with label and score."""
        from app.services.model_service import model_service
        import io
        from PIL import Image

        if model_service.model_ready:
            img = Image.new("RGB", (224, 224), color=(180, 140, 100))
            buf = io.BytesIO()
            img.save(buf, format="JPEG")
            buf.seek(0)

            response = client.post(
                "/api/predict",
                files={"file": ("sample.jpg", buf.getvalue(), "image/jpeg")},
            )
            assert response.status_code == 200
            data = response.json()
            assert "label" in data
            assert "score" in data
            assert "score_type" in data
            assert data["score_type"] == "model_probability"
            assert "message" in data
            assert "model_version" in data


class TestRootEndpoint:
    """Tests for GET /."""

    def test_root_returns_info(self, client):
        response = client.get("/")
        assert response.status_code == 200
        data = response.json()
        assert "name" in data
        assert data["name"] == "SignBridge API"
