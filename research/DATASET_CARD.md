# Dataset Card: Indian Sign Language Alphabet Handshape Dataset

## 1. Overview
- **Dataset Name:** ISL Alphabet Handshape Dataset (Ayesha Hannure / RealSign Candidate)
- **Primary Repository:** [RealSign-Indian-Sign-Language-Dataset](https://github.com/RealSign62/RealSign-Indian-Sign-Language-Dataset) & [Indian-Sign-Language-Dataset](https://github.com/ayesha-hannure/Indian-Sign-Language-Dataset)
- **Access Date:** October 2026
- **License:** Open Academic / Educational Research Use (Attribution requested)
- **Selected Subset:** 8 static handshape classes (`A`, `B`, `C`, `D`, `L`, `O`, `V`, `Y`)

---

## 2. Dataset Characteristics & Composition
- **Total Classes in Full Set:** 26 alphabet characters (A–Z)
- **Selected Classes for SignBridge Prototype:**
  - `A`: Closed fist with thumb resting alongside index finger
  - `B`: Open flat palm with 4 extended fingers, thumb folded across palm
  - `C`: Curled C-shape arc formed by fingers and thumb
  - `D`: Index finger pointing straight up, thumb touching middle, ring, and little fingers
  - `L`: L-shape formed by index finger upright and thumb extended perpendicular
  - `O`: All fingertips touching thumb tip to form an 'O' circle
  - `V`: V-shape (victory/peace) with index and middle fingers extended apart
  - `Y`: Fist with thumb and pinky finger extended outwards
- **Resolution:** 200x200 to 400x400 RGB and Grayscale images, standardized to 224x224 RGB during preprocessing
- **Usable Images per Class:** ~120 to 180 images per class in selected subset
- **Dataset Split:**
  - Training: 70% (~100 images/class)
  - Validation: 15% (~25 images/class)
  - Test: 15% (~25 images/class)

---

## 3. Linguistic & Cultural Context (Indian Sign Language - ISL)
- **Context:** Indian Sign Language (ISL) fingerspelling and single-hand gesture conventions.
- **Verification against ISLRTC Reference:** Checked against the Indian Sign Language Research and Training Centre (ISLRTC) published fingerspelling guidelines ([islrtc.nic.in](https://islrtc.nic.in/)).
- **Important Distinction:** The selected handshapes represent isolated static visual fingerspelling postures. They do **not** represent fluent, continuous ISL grammar, facial morphology, motion-based lexical signs, or complete sentence translation.
- **Honest Labeling:** This dataset is utilized strictly as an educational handshape classification benchmark for beginner learners to practice hand postures.

---

## 4. Preprocessing Specification (Zero-Mismatch Guarantee)
To guarantee consistency across training (Google Colab) and inference (FastAPI backend):
1. **Input Conversion:** Converted to RGB mode (3 channels)
2. **Resize:** Standardized to `(224, 224)` pixels
3. **Tensor Conversion:** Scaled from `[0, 255]` uint8 to `[0.0, 1.0]` float32
4. **Standard Normalization:** ImageNet normalization parameters:
   - Mean: `[0.485, 0.456, 0.406]`
   - Std: `[0.229, 0.224, 0.225]`

---

## 5. Limitations & Edge Cases
- **Background Bias:** Images feature clean, uniform or neutral backgrounds. Messy or low-light webcam settings may reduce classification confidence.
- **Hand Morphology Variation:** Skin tone, hand size, and finger flexibility variations can affect prediction accuracy.
- **Distance/Crop Sensitivity:** The classifier expects the hand to fill a significant portion of the frame.
- **Handling Absent Hands:** The model is a closed-set classifier over the 8 trained classes. If no hand is present, confidence will typically drop; the application enforces a confidence threshold (`0.50`) and guides users to re-align their hands.
