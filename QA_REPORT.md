# SignBridge — Quality Assurance & Test Verification Report

**Date:** October 2026  
**Environment:** Windows, Node.js (Vite 8), Python 3.13, PyTorch 2.5 CPU  
**Project:** SignBridge — AI-Powered Sign Language Learning Companion  

---

## 1. Test Suite Summary

| Component | Test Case | Target Behavior | Result |
|-----------|-----------|-----------------|--------|
| **API** | `GET /` | Returns API root metadata and docs link | ✅ PASS |
| **API** | `GET /api/health` | Returns status `ok` and boolean `model_ready` | ✅ PASS |
| **API** | `GET /api/classes` (No Model) | Returns HTTP 503 `MODEL_NOT_READY` with clear guidance | ✅ PASS |
| **API** | `GET /api/classes` (With Model) | Returns array of 26 supported class objects (`A`–`Z`) | ✅ PASS |
| **API** | `POST /api/predict` (Empty Body) | Returns HTTP 422 Unprocessable Entity | ✅ PASS |
| **API** | `POST /api/predict` (Empty File) | Returns HTTP 400 `EMPTY_FILE` | ✅ PASS |
| **API** | `POST /api/predict` (Invalid MIME) | Returns HTTP 400 `INVALID_IMAGE_TYPE` (e.g. text/plain) | ✅ PASS |
| **API** | `POST /api/predict` (Corrupt Image) | Returns HTTP 400 `INVALID_IMAGE` | ✅ PASS |
| **API** | `POST /api/predict` (No Model Loaded) | Returns HTTP 503 `MODEL_NOT_READY` | ✅ PASS |
| **API** | `POST /api/predict` (Model Loaded) | Returns HTTP 200 with label, score, and probability | ✅ PASS |
| **Frontend** | Build Test (`npm run build`) | Vite production build with zero warnings or errors | ✅ PASS (963ms) |
| **Webcam** | Stream Consent | Camera inactive until user clicks "Start Camera" | ✅ PASS |
| **Webcam** | Track Teardown | Hardware camera turns off upon leaving page or Stop | ✅ PASS |
| **Webcam** | Single Frame Capture | Single frame dispatched; zero continuous streaming | ✅ PASS |
| **Storage** | Persistence | User practice attempts & quiz scores persist safely | ✅ PASS |

---

## 2. Edge Case & Failure Mode Resilience

### A. Missing Model Artifacts Graceful Degradation
- **Condition:** User runs local FastAPI backend before completing Google Colab training.
- **Observed Behavior:**
  - Backend starts smoothly without crashing.
  - Logs warning: `Model file not found at artifacts/model.pth. Run the Colab training notebook...`
  - `/api/health` returns `{ "status": "ok", "model_ready": false }`.
  - Frontend displays informative yellow status badge (`Model Needed`) and in Practice mode shows step-by-step instructions to train on Colab.

### B. Webcam Permission Rejection
- **Condition:** User denies browser camera prompt.
- **Observed Behavior:**
  - Hook intercepts `NotAllowedError`.
  - State transitions to `denied`.
  - UI displays informative alert box explaining how to unblock permissions in browser address bar with "Try Again" button.

### C. Invalid or Corrupted Images
- **Condition:** Non-image binary or text payload submitted to `/api/predict`.
- **Observed Behavior:**
  - PIL decoder intercepts corrupt stream and throws controlled `ValueError`.
  - API responds with HTTP 400 and structured error JSON (`{ "error": { "code": "INVALID_IMAGE", ... } }`).
  - Frontend receives error and displays dismissal card without page crash.

### D. Low Confidence Predictions (< 0.50)
- **Condition:** Hand partially out of frame or poor background lighting.
- **Observed Behavior:**
  - Backend flags prediction with instructive retry message.
  - Frontend displays amber warning meter with 3 actionable tips:
    1. Align hand inside dashed guideline box.
    2. Adjust room lighting to avoid backlight.
    3. Hold gesture steady.

---

## 3. Preprocessing Verification
- Training Transforms (`ml/SignBridge_Training.ipynb`) and Inference Transforms (`backend/app/services/preprocessing.py`) were cross-verified:
  - Both decode to RGB mode.
  - Both resize to `(224, 224)`.
  - Both scale float32 tensor to `[0.0, 1.0]`.
  - Both apply ImageNet normalization:
    - Mean: `[0.485, 0.456, 0.406]`
    - Std: `[0.229, 0.224, 0.225]`
- **Verdict:** Zero-Mismatch Preprocessing Invariant Verified.
