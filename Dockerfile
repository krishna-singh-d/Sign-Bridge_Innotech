# Production Dockerfile for SignBridge Unified Deployment
FROM python:3.11-slim

WORKDIR /app

# Prevent Python from writing .pyc files and buffer stdout
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PYTHONPATH=/app/backend \
    PORT=8000

# Install CPU-only PyTorch (only ~160 MB, avoids 2.5 GB of CUDA packages on free-tier CPU instances)
RUN pip install --no-cache-dir torch torchvision --index-url https://download.pytorch.org/whl/cpu

# Install backend dependencies
RUN pip install --no-cache-dir \
    fastapi==0.115.6 \
    "uvicorn[standard]==0.34.0" \
    python-multipart==0.0.20 \
    Pillow==11.1.0 \
    pydantic==2.10.4

# Copy backend code, model artifacts, and pre-built frontend distribution
COPY backend/ ./backend/
COPY artifacts/ ./artifacts/
COPY frontend/dist/ ./frontend/dist/

# Expose web service port
EXPOSE 8000

# Start Uvicorn
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
