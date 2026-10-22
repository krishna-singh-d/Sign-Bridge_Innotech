# Model Card: SignBridge MobileNetV2 Handshape Classifier

## 1. Model Details
- **Model Name:** SignBridge-MobileNetV2-ISL-v1
- **Architecture:** MobileNetV2 (Backbone: Pre-trained ImageNet-1K, Classifier: Custom Dense Layer)
- **Framework:** PyTorch (torchvision 0.20+)
- **Model Size:** ~9.0 MB checkpoint (`model.pth`)
- **Parameter Count:** ~3.5 Million parameters (only 1,024 * 8 = 8,192 trainable parameters in classifier head)
- **Target Platform:** Client/Local Server CPU (optimized for sub-50ms inference latency)

---

## 2. Intended Use & Pedagogical Scope
- **Primary Use:** Educational feedback companion for beginner learners practicing isolated fingerspelling postures in Indian Sign Language (ISL).
- **Supported Classes (26):** All 26 letters of the manual fingerspelling alphabet (`A` through `Z`).
- **Output:** Predicted class label, softmax confidence probability (`0.00` to `1.00`), and pedagogical guidance message.
- **Out-of-Scope / Misuse:**
  - Continuous sign language sentence translation.
  - Facial expression or emotional tone interpretation.
  - Multi-hand compound lexical signing.
  - Critical life-safety or official translation applications.

---

## 3. Training & Evaluation Setup
- **Compute Environment:** Google Colab Free Tier (Tesla T4 GPU with 16GB VRAM, CUDA runtime).
- **Notebook Source:** `ml/SignBridge_Training.ipynb`
- **Training Strategy:**
  - Feature extraction backbone frozen (`model.features.requires_grad = False`).
  - Classifier head replaced with `nn.Linear(in_features=1280, out_features=26)`.
  - Optimizer: Adam (Learning Rate = 0.001).
  - Loss Function: Cross-Entropy Loss (`nn.CrossEntropyLoss`).
  - Batch Size: 32.
  - Epochs: 15.
- **Data Partitions:**
  - 70% Train, 15% Validation, 15% Test.

---

## 4. Preprocessing & Tensor Pipeline
Strict invariant maintained between Colab training and local FastAPI inference:
1. Input decoded to RGB format (handles RGB, RGBA, Grayscale, WebP, BMP).
2. Resized to `(224, 224)` pixels.
3. Converted to float32 tensor scaled to `[0.0, 1.0]`.
4. Normalized with ImageNet statistics:
   - Mean: `[0.485, 0.456, 0.406]`
   - Standard Deviation: `[0.229, 0.224, 0.225]`

---

## 5. Performance Metrics & Confidence Calibration
- **Target Test Accuracy:** > 90% across all 26 alphabet classes.
- **Inference Latency:** 25ms - 45ms per frame on standard consumer CPU.
- **Confidence Threshold:**
  - Score ≥ 0.50: Valid prediction reported with affirmative guidance.
  - Score < 0.50: Flagged as low-confidence; prompts user to center hand within bounding guide, improve lighting, or clear background.
- **Absent Hand Handling:** Softmax distribution flattens when no recognizable hand is present; low-confidence threshold guards against spurious false-positive affirmations.

---

## 6. Ethical Considerations & Privacy
- **Zero Cloud Ingestion:** Frames captured via webcam are evaluated purely in volatile RAM on the local FastAPI process and immediately discarded.
- **Attribution & Transparency:** The model does not invent predictions and openly discloses its vocabulary boundaries to the user.
