# 🌉 SignBridge — AI-Powered Sign Language Learning Companion

[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg?style=flat&logo=fastapi)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/Frontend-React%2019-61DAFB.svg?style=flat&logo=react)](https://react.dev)
[![PyTorch](https://img.shields.io/badge/Model-MobileNetV2%20(PyTorch)-EE4C2C.svg?style=flat&logo=pytorch)](https://pytorch.org)
[![Google Colab](https://img.shields.io/badge/Training-Google%20Colab%20(T4%20GPU)-F9AB00.svg?style=flat&logo=googlecolab)](https://colab.research.google.com)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> An interactive web application built for beginner learners of **Indian Sign Language (ISL)** fingerspelling. SignBridge provides real-time webcam handshape classification, confidence scoring, visual posture guidance, and gamified quizzes with 100% on-device privacy.

---

## 🚀 Key Features

- 🖐️ **26 Supported Handshape Classes:** Master the complete manual alphabet (**A through Z**) with authentic real-world camera photo guides.
- 📹 **Live Camera Feedback:** Align your hand with the intuitive bounding guide; capture a frame and get instant AI feedback.
- ⚡ **Sub-40ms Inference:** Powered by MobileNetV2 with pre-trained ImageNet features fine-tuned across all 26 alphabet handshapes.
- 🎯 **Pedagogical Correction Guidance:** Detects posture mismatches and provides actionable advice (lighting, framing, finger extension).
- 🏆 **Gamified Knowledge Quiz:** Test handshape recall across all 26 letters with Blitz (5), Standard (10), or Mastery (26) modes.
- 🛡️ **Zero Cloud Storage Privacy:** Video feeds run entirely in your browser; single frames are evaluated in local RAM and discarded immediately.
- ☁️ **Decoupled Colab GPU Training:** Train on free Google Colab GPUs in ~5-6 minutes; simply drop 2 small artifact files into your local folder.

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    GOOGLE COLAB (FREE T4 GPU)                   │
│                                                                 │
│  ml/SignBridge_Training.ipynb                                   │
│  ├── 1. Downloads ISL dataset (~115 MB)                         │
│  ├── 2. Stratified 70/15/15 Train/Val/Test Split                │
│  ├── 3. Fine-tunes MobileNetV2 (all 26 classes A–Z)             │
│  └── 4. Auto-downloads:                                         │
│         • model.pth (~9 MB)                                     │
│         • class_mapping.json (~1 KB)                            │
└────────────────────────────────┬────────────────────────────────┘
                                 │
                   Move 2 files into artifacts/
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                    LOCAL INFERENCE APPLICATION                  │
│                                                                 │
│  frontend/ (React 19 + Vite 8)     backend/ (FastAPI + PyTorch) │
│  ├── Forest & Mint Theme (Tailwind)├── Lifespan Model Loader    │
│  ├── 26 Real Handshape Cards       ├── GET  /api/health         │
│  ├── Practice Webcam Viewport      ├── GET  /api/classes        │
│  ├── Interactive Quiz Mode (A–Z)   └── POST /api/predict        │
│  └── localStorage Progress                                      │
└─────────────────────────────────────────────────────────────────┘
```

---

## ⚡ Quickstart Guide

### Step 1: Model Training on Google Colab (Optional if artifacts exist)
1. Go to [Google Colab](https://colab.research.google.com/) and click **Upload** -> select [`ml/SignBridge_Training.ipynb`](ml/SignBridge_Training.ipynb).
2. Click **Runtime** → **Change runtime type** → select **T4 GPU** → click **Save**.
3. Click **Runtime** → **Run all** (or press `Ctrl + F9`).
4. Training completes in ~3 minutes. Two files will automatically download to your computer:
   - `model.pth`
   - `class_mapping.json`
5. Move both files into the [`artifacts/`](artifacts/) directory of this project:
   ```
   Innotech/artifacts/model.pth
   Innotech/artifacts/class_mapping.json
   ```

*(Note: Even without the model files, the backend starts gracefully and informs you that training artifacts are needed).*

---

### Step 2: Start the FastAPI Backend

In a new terminal:
```bash
# Navigate to backend
cd backend

# Install dependencies
pip install -r requirements.txt

# Start the uvicorn server
python -m uvicorn app.main:app --reload --port 8000
```
- API will be live at: `http://localhost:8000`
- Interactive OpenAPI docs: `http://localhost:8000/docs`

---

### Step 3: Start the React Frontend

In a second terminal:
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```
- Open `http://localhost:5173` in your browser!

---

## 📡 API Specification

### `GET /api/health`
Checks backend and model readiness.
```json
{
  "status": "ok",
  "model_ready": true,
  "model_version": "mobilenetv2-isl-v1"
}
```

### `GET /api/classes`
Returns the verified list of supported sign classes.
```json
{
  "classes": [
    {"label": "A", "display_name": "A"},
    {"label": "B", "display_name": "B"},
    ...
  ]
}
```

### `POST /api/predict`
Accepts a single image frame (`multipart/form-data`, key: `file`).
```json
{
  "label": "V",
  "score": 0.9412,
  "score_type": "model_probability",
  "message": "Prediction completed",
  "model_version": "mobilenetv2-isl-v1"
}
```

---

## 🧪 Running Tests

### Backend Test Suite
```bash
python -m pytest backend/tests/ -v
```

### Frontend Build Verification
```bash
cd frontend
npm run build
```

---

## 🚀 Deployment Guide

SignBridge can be deployed in two convenient ways:

### Option A: Unified All-in-One (Recommended — Single URL)
Deploy frontend, backend, and PyTorch AI model together as a single containerized web service.
- **Platforms:** [Render](https://render.com) (Web Service with Docker) or [Hugging Face Spaces](https://huggingface.co/spaces) (Docker / CPU Basic).
- **Advantages:** 1 single URL, automated free HTTPS (essential for webcam permissions), zero CORS setup.
- **How to deploy on Render:**
  1. Push your repository to GitHub.
  2. In Render Dashboard, click **New +** -> **Web Service**.
  3. Connect `https://github.com/krishna-singh-d/Sign-Bridge_Innotech`.
  4. Select **Docker** environment (it automatically detects `Dockerfile` and `render.yaml`).
  5. Click **Deploy Web Service**. You will receive an `https://signbridge.onrender.com` URL.

### Option B: Decoupled Deployment (Global CDN Frontend + Python API)
Deploy the frontend static SPA to a CDN and the FastAPI backend to a Python host.
- **Frontend on Vercel:**
  1. Import GitHub repository in [Vercel](https://vercel.com).
  2. Set **Root Directory** to `frontend`.
  3. Add Environment Variable: `VITE_API_URL=https://your-backend.onrender.com`.
  4. Deploy to get `https://your-app.vercel.app`.
- **Backend on Render:**
  1. In Render Dashboard, click **New +** -> **Web Service**.
  2. Build Command: `pip install -r backend/requirements.txt`
  3. Start Command: `PYTHONPATH=backend uvicorn app.main:app --host 0.0.0.0 --port $PORT`
  4. Add Environment Variable: `FRONTEND_ORIGIN=https://your-app.vercel.app`.

---

## 📚 Linguistic Standards & Ethical AI Disclaimer

- **Standard Reference:** Checked against the [Indian Sign Language Research and Training Centre (ISLRTC)](https://islrtc.nic.in/) official fingerspelling guidelines.
- **Pedagogical Boundary:** SignBridge is a visual classification aid for static alphabet fingerspelling. It does **not** translate continuous sign language sentences or emotional facial expressions.
- **Privacy:** Video frames are never recorded, persisted, or transmitted to any remote server.

---

## 📄 License
Released under the MIT License for educational and hackathon demonstration purposes.
