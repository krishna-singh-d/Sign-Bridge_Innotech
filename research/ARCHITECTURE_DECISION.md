# Architecture Decision Record (ADR): SignBridge Model Training & Deployment

## 1. Context & Problem Statement
SignBridge requires an interactive web application that captures user webcam frames, classifies the performed sign handshape, and provides pedagogical guidance in real-time.
Because local development workstations may lack discrete NVIDIA GPUs, running model fine-tuning locally can result in slow training iterations, thermal throttling, and dependency friction (CUDA drivers).

## 2. Decision: Decoupled Cloud Training (Google Colab) + Local FastAPI Inference
We adopt a **Decoupled Training & Inference Architecture**:
1. **Model Fine-Tuning in Google Colab (Cloud T4 GPU):**
   - High-throughput GPU acceleration for PyTorch training (~2-3 minutes total runtime).
   - Pre-configured CUDA runtime without local installation overhead.
   - Generates two explicit, portable artifacts:
     - `artifacts/model.pth`: PyTorch state dictionary of the fine-tuned classifier head (~9 MB).
     - `artifacts/class_mapping.json`: Explicit integer-to-label dictionary (`{"0": "A", "1": "B", ...}`).

2. **Local Inference via FastAPI Backend:**
   - Lightweight, asynchronous REST API serving on CPU.
   - Strict adherence to the contract: zero runtime dependency on GPU or Colab during inference.
   - Graceful fallback: If model weights are not yet present in `artifacts/`, backend boots safely, reports `model_ready: false` on `/api/health`, and advises the user without crashing.

3. **Client-Side React SPA (Vite + Vanilla CSS):**
   - Runs in the user's browser, handling camera streams locally.
   - Zero continuous streaming to backend; single-frame on-demand capture to respect privacy and minimize latency.
   - Clean pedagogical loop (Learn → Practice → Quiz) with local storage persistence.

## 3. Model Architecture Selection
- **Selected Backbone:** `MobileNetV2` (pretrained on ImageNet-1K).
- **Rationale:**
  - Lightweight parameter footprint (~3.5M parameters total, model checkpoint ~9-14 MB).
  - Rapid forward-pass inference on standard consumer CPU (< 40ms per frame).
  - Transfer learning: By freezing convolutional feature extraction layers (`features`), only the final Linear classification head learns, preventing overfitting on small sign datasets and converging in <15 epochs.

## 4. Zero-Mismatch Data Preprocessing Invariant
Discrepancies in image normalization, scaling, or color ordering between training and inference are the #1 cause of broken live vision models.
- **Strict Invariant:**
  Both `ml/SignBridge_Training.ipynb` and `backend/app/services/preprocessing.py` enforce:
  ```python
  transforms.Compose([
      transforms.Resize((224, 224)),
      transforms.ToTensor(),
      transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
  ])
  ```
  Both pipelines decode input into RGB mode prior to tensor conversion.

## 5. Alternatives Considered
- **MediaPipe Hands Landmarks + MLP:**
  - *Pros:* Very fast on CPU.
  - *Cons:* Relies on Google MediaPipe proprietary landmark detector which struggles under certain lighting and hand angles, and adds complex JS/Python interop. Direct MobileNetV2 classification provides direct end-to-end computer vision experience.
- **YOLOv8 / Faster-RCNN Object Detection:**
  - *Overkill:* Bounding box localization is unnecessary when user aligns hand within guided target overlay. Adds large inference weight (>50 MB) and slower inference on CPU.
