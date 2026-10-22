# SignBridge — Coding-Agent Build Specification and Master Prompts

**Purpose:** Build a demo-ready, locally runnable prototype of SignBridge in three days for a departmental hackathon.

**Primary stack:** React + Vite + TypeScript (or JavaScript if the coding agent needs to keep setup simpler), FastAPI + Python, a small image-classification model trained on a documented dataset, and a clear learning-focused UI.

**Reality check:** No prompt can guarantee software has zero bugs. This specification requires the coding agent to run the application, test the real webcam-to-model path, fix observed errors, and document anything that remains unverified. Do not claim a feature works unless it has been run and checked.

---

## 0. How to use this file

Use these prompts in order in one coding-agent session/repository. Do not ask the agent to implement the entire project in one enormous step.

1. Paste **Prompt 0 — Project rules and planning**.
2. Review its plan and chosen dataset/model path.
3. Paste **Prompt 1 — Scaffold the application**.
4. Paste **Prompt 2 — Dataset and model training**.
5. Paste **Prompt 3 — FastAPI inference backend**.
6. Paste **Prompt 4 — React frontend and webcam integration**.
7. Paste **Prompt 5 — End-to-end testing and bug fixing**.
8. Paste **Prompt 6 — Final demo and submission package**.

If the agent has repository access, let it inspect the current repository before editing. If it does not have terminal access, it must state which commands you need to run yourself and must not pretend tests passed.

## 1. Product definition

### Name
**SignBridge — AI-Powered Sign Language Learning Companion**

### Problem
Beginners need an approachable way to practise selected sign-language handshapes and receive immediate feedback. Static learning material alone does not provide an interactive practice loop.

### Prototype solution
A local web application that:
- introduces the project and its limitations;
- lets a learner select a small supported set of static handshape classes;
- displays a reference image/lesson card for each supported class;
- opens the webcam with clear permission and error handling;
- sends a captured frame to a FastAPI inference endpoint;
- displays the predicted class and a score only when the model can produce one;
- offers retry guidance for missing hands, invalid images, low-confidence predictions, or server errors;
- includes a small quiz and local progress tracking;
- has an About / Sources panel naming the training dataset and reference vocabulary source.

### Strict scope for a three-day prototype
- Recognize **5–10 classes initially**, and only expand if the end-to-end path is stable.
- Prefer static alphabet/fingerspelling handshapes if the selected dataset truly contains those classes.
- Treat the chosen model as a **visual handshape classifier**, not a complete sign-language translator.
- Do not implement sentence translation, speech-to-sign, sign-to-speech, facial-expression interpretation, authentication, cloud deployment, payments, or a database unless the core prototype is already reliable.
- A quiz may be implemented entirely in the frontend. Store simple progress in `localStorage`.
- The app must not invent predictions when no hand is visible or the input is invalid.

### Language and cultural accuracy
Indian Sign Language (ISL) is the intended context only if the chosen dataset's labels and gestures are verified to correspond to ISL. An alphabet image dataset may contain English-letter labels but may not be an authoritative ISL teaching resource. Verify a small subset against ISLRTC reference materials and describe any mismatch honestly. Do not label arbitrary hand gestures as ISL.

---

## 2. Dataset and research sources

### Candidate A — RealSign ISL Alphabet Dataset
Repository:
https://github.com/RealSign62/RealSign-Indian-Sign-Language-Dataset

README:
https://github.com/RealSign62/RealSign-Indian-Sign-Language-Dataset/blob/main/README.md

Use this as the **first candidate**, not an unquestioned guarantee. Before training, the coding agent must:
1. inspect the current repository README and directory structure;
2. verify that the repository is accessible and the files can be downloaded;
3. inspect the actual labels and image samples;
4. verify the current licence and attribution requirements;
5. confirm the selected classes are relevant to the project's stated language/context;
6. record the dataset URL, access date, licence text/link, class names, number of usable images per class, and any known limitations in `research/DATASET_CARD.md`.

Do not silently fabricate a download URL, file layout, number of images, class names, or licence. If this dataset is unavailable, mislabeled, too large, or unsuitable, stop and report that clearly before switching.

### Candidate B — INCLUDE
Paper: *INCLUDE: A Large Scale Dataset for Indian Sign Language Recognition* (ACM Multimedia 2020).
Paper DOI: https://doi.org/10.1145/3394171.3413528
Project repository: https://github.com/AI4Bharat/INCLUDE
Hugging Face dataset page: https://huggingface.co/datasets/ai4bharat/INCLUDE

This is a more complex isolated-sign recognition dataset. Use only if Candidate A is unsuitable and the team can handle its data format and licence in the time available. Inspect the current dataset card and repository instructions before use.

### Candidate C — iSign
Paper: *iSign: A Benchmark for Indian Sign Language Processing* (Findings of ACL 2024).
Paper: https://aclanthology.org/2024.findings-acl.643/
Project: https://exploration-lab.github.io/iSign/
Dataset: https://huggingface.co/datasets/Exploration-Lab/iSign

This is a larger and more complex benchmark. It is **not the default choice** for a three-day demo. Check its current terms; do not assume research-only data is cleared for all uses.

### Official ISL reference
Indian Sign Language Research and Training Centre (ISLRTC):
https://islrtc.nic.in/
ISLRTC FAQ / use conditions:
https://islrtc.nic.in/faq/

Use official ISLRTC materials to check vocabulary/reference signs. A dictionary is not automatically a ready-to-train ML dataset. Follow attribution and use conditions, and do not copy/repackage its videos without verifying permissions.

### Dataset integrity requirements
- Do not claim a dataset is official unless its publisher is an official body.
- Do not assume the licence from a search snippet; inspect the current source.
- Do not scrape or redistribute videos without permission.
- Never put personal or identifiable raw participant data in a public Git repository.
- Keep a data card and cite dataset/paper in the UI and README.
- Keep the original test/validation split if it is trustworthy and documented.
- Avoid train/test leakage. If signer IDs exist, split by signer. If not, use the publisher's split and disclose the limitation.
- Report actual metrics only. Do not make up accuracy.

---

## 3. Architecture decision

### Default recommended architecture: image classifier
Because the first candidate is an image dataset, the shortest path is:
1. React captures a single webcam frame.
2. React sends the image to FastAPI as `multipart/form-data`.
3. FastAPI validates the upload, applies the exact same preprocessing as training, runs the trained image classifier, and returns the predicted class and score if available.
4. React displays the result or a clear retry/error state.

A small pretrained image model with a classification head may be used if training dependencies and hardware support it. For maximum simplicity, use a compact model or a straightforward baseline. Do not build a large deep-learning architecture from scratch in three days. Keep training code reproducible.

### Optional alternative: MediaPipe landmarks + classical classifier
Use only if the coding agent can quickly extract landmarks consistently from training images and live webcam input:
1. MediaPipe extracts 21 hand landmarks.
2. A consistent normalization/preprocessing function converts them to features.
3. A scikit-learn Random Forest classifier predicts a class.
4. FastAPI accepts landmarks or an image and returns a result.

Do not implement both architectures. The agent must select one based on the actual dataset and installed environment, document the decision in `research/ARCHITECTURE_DECISION.md`, and proceed with that one.

### Expected system diagram

```text
React + Vite
  ├── Learn/reference cards
  ├── Webcam permission and frame capture
  ├── Practice prediction and feedback
  ├── Quiz
  └── localStorage progress
           |
           | POST /api/predict (one captured image)
           v
FastAPI
  ├── input validation and size/type limits
  ├── shared image preprocessing
  ├── loaded trained model
  └── structured JSON response
           |
           v
Trained model + verified class-label mapping
```

The backend should receive individual frames only when the user presses “Check my sign” or a controlled practice action. Do not continuously upload video. Do not save webcam frames by default.

---

## 4. Master Prompt 0 — Project rules and planning

Paste this first:

> You are the senior full-stack engineer and ML engineer responsible for implementing SignBridge, a three-day departmental hackathon prototype. Read this complete specification before coding.
>
> **Stack:** React + Vite, preferably TypeScript; Python FastAPI; a small image-classification model trained on a verified public dataset. The team is familiar with React and FastAPI. Do not switch frameworks without explaining a concrete blocker.
>
> **First task: inspect the repository and environment.** Report what already exists, available runtime/tool access, operating system assumptions, and which commands you can actually run. Do not claim you ran a command unless you did.
>
> **Before implementation, verify the dataset.** Start with the RealSign repository listed in this specification. Inspect the current README, directory structure, class names, sample images, licence, and actual download method. If you cannot access it or it is unsuitable, stop and present a specific fallback decision using INCLUDE; do not invent dataset facts. Create `research/DATASET_CARD.md` with the source URL, paper if applicable, licence link, classes selected, counts after validation, limitations, and access date.
>
> **Select one ML pipeline only.** Default to image classification because the candidate data is images. Use a compact model and minimal dependencies. Use MediaPipe landmarks plus a scikit-learn classifier only if it is demonstrably simpler with the available data. Record the choice in `research/ARCHITECTURE_DECISION.md`.
>
> **Build a small reliable vertical slice:** load the model → send one webcam frame → receive a real prediction → show it in React. Do not spend time on optional features before this works.
>
> **Engineering rules:**
> - Use clear module boundaries and readable code.
> - Pin tested dependencies in backend requirements and frontend lockfile.
> - Add `.env.example` only if environment variables are needed; never commit secrets.
> - Configure CORS for the local frontend origin only, via settings.
> - Validate upload type and size; handle malformed input and model-not-ready states.
> - Do not persist webcam images unless explicitly necessary and consented to.
> - Keep API responses consistent and user-friendly.
> - Include a health endpoint and model status.
> - Add tests for preprocessing, prediction response shape, invalid inputs, and frontend error/loading states.
> - Use the same preprocessing in training and inference.
> - Never fabricate model results or confidence scores. If the model has no calibrated probability, describe the output as a model score rather than a probability.
> - No full sign-language translation claims. This prototype recognizes only the verified classes it was trained on.
> - Do not use placeholder fake predictions in the final demo path. If the model is unavailable, show a clear setup error.
> - Do not add a database, login, cloud deployment, LLM, or unrelated features.
>
> **Workflow:** produce a short implementation plan and file tree first. Then implement in small stages. After each stage, run relevant checks and fix failures before continuing. Keep a `BUILD_STATUS.md` with commands run, actual results, known issues, and next steps. Do not state “bug-free”; report what has and has not been tested.
>
> First respond with: (1) dataset verification findings, (2) architecture choice, (3) proposed file tree, (4) day-by-day priorities, and (5) exact dependencies. Do not start a large unreviewed code dump.

---

## 5. Master Prompt 1 — Scaffold the application

> Implement the repository scaffold for SignBridge using the architecture selected in the planning phase.
>
> Requirements:
> 1. Create a `frontend/` React + Vite application. Use TypeScript if it does not materially slow implementation. Add a small, consistent design system using CSS variables and reusable components.
> 2. Create a `backend/` FastAPI application with a clean module structure, a health route, configuration, model-loading interface, request/response schemas, and CORS configuration restricted to the local frontend origin.
> 3. Create `ml/` for dataset inspection, training, preprocessing, and evaluation scripts; `research/` for dataset/architecture cards; `tests/` for backend tests.
> 4. Add root README with prerequisites and exact development commands. Add `.gitignore` for virtual environments, build output, caches, model checkpoints, local data, and environment files as appropriate. Do not ignore small model artifacts that the project needs to run; instead document whether the model artifact is downloaded/generated locally.
> 5. Add a frontend API base URL configuration that works locally and gives a useful error if the backend is unavailable.
> 6. Make the first screen a polished but restrained SignBridge landing/dashboard with navigation to Learn, Practice, Quiz, and About/Sources.
> 7. Do not create fake AI results. The practice screen should show a clear “Model not ready” state until a real trained model is available.
> 8. Use semantic HTML, keyboard-accessible controls, visible focus states, responsive layout, and readable contrast.
>
> Run installation/build checks where available. Fix all errors you can reproduce. List every created file and exact commands to run the frontend and backend.

---

## 6. Master Prompt 2 — Dataset verification, training, and evaluation

> Implement the data pipeline and training script for the verified dataset chosen in the architecture decision.
>
> **Before coding:** inspect the actual dataset structure and licence. Never assume a directory layout. Write a robust inspection script that reports class names, valid image counts, corrupt/unreadable images, dimensions, and class imbalance. If dataset download requires credentials, manual acceptance, or is unavailable in this environment, provide exact manual instructions and do not bypass access controls.
>
> Requirements:
> 1. Select a small subset of 5–10 classes for the demo. The selected labels must match the dataset's actual labels. Document why these classes were selected.
> 2. Use a reproducible train/validation/test strategy. Preserve the dataset's official split if reliable. If signer identifiers are available, avoid signer leakage. Never split near-duplicate frames randomly across train and test. Record limitations if signer identities or an official split are unavailable.
> 3. Implement preprocessing once and reuse the same function during inference. Validate image format, dimensions, colour channels, resizing, and normalization.
> 4. Use a compact image model appropriate to the available compute. Prefer a pretrained lightweight model if its licence, dependency availability, and training time are acceptable. Otherwise implement a simple baseline. Avoid requiring a GPU.
> 5. Make training deterministic as far as practical by setting seeds and documenting nondeterminism.
> 6. Save the model artifact and class-index mapping in a documented path. Save the preprocessing settings and training configuration alongside them.
> 7. Add an evaluation script that reports test accuracy, macro precision/recall/F1, per-class metrics, and a confusion matrix. Export a human-readable JSON/CSV summary. These must be computed from the held-out test set.
> 8. Add checks for missing classes, too few samples, corrupt images, missing artifact, and mismatched class mapping.
> 9. Add a clear command such as `python -m ml.train --data-dir ... --output-dir ...` and document it. If command-line arguments are not appropriate, provide an equally clear script interface.
> 10. Never hard-code expected accuracy or claim results before the training/evaluation command has actually run.
>
> At the end, report exact dataset counts, selected classes, train/validation/test counts, model architecture, training duration if measured, actual metrics, and known limitations. If training cannot run due to environment limits, say so and give the exact commands I must run locally.

---

## 7. Master Prompt 3 — FastAPI inference backend

> Implement the real FastAPI inference API using the trained model and preprocessing pipeline created in the previous stage.
>
> Required endpoints:
>
> **`GET /api/health`**
> - Returns service status and whether the model is loaded.
> - Must not report “ready” if the model artifact or class mapping is missing.
>
> **`GET /api/classes`**
> - Returns the supported class labels and safe display names from the verified label mapping.
>
> **`POST /api/predict`**
> - Accepts one image upload as `multipart/form-data` under a documented field name, for example `file`.
> - Enforce a configurable file-size limit.
> - Accept only supported image MIME types and verify that the bytes decode to a valid image; do not trust MIME type alone.
> - Apply the exact same preprocessing as training.
> - Return a stable response schema such as:
>
> ```json
> {
>   "label": "A",
>   "score": 0.87,
>   "message": "Prediction completed",
>   "model_version": "local-demo"
> }
> ```
>
> This is only an example response; the actual label and score must come from the loaded model. If the model cannot provide a probability, call the field `score` and document its meaning. Do not describe an uncalibrated score as a reliable probability.
>
> Error behaviour:
> - 400 or 422 for invalid/empty/unreadable image input, using a consistent JSON error schema.
> - 413 for files above the configured limit where practical.
> - 503 if the model is not available.
> - 500 only for unexpected server errors; log useful diagnostic details without exposing secrets or stack traces to the client.
>
> Additional requirements:
> - Load the model once during application startup, not for every request.
> - Do not save uploaded images to disk by default.
> - Add request timeout/size considerations and basic input validation.
> - Restrict CORS to the configured local frontend origin.
> - Add unit tests for health/model status, classes, valid image prediction, malformed bytes, unsupported media, oversized input, and missing model.
> - Add a small sample API request to the README.
> - Ensure OpenAPI docs are available at `/docs` for local development.
>
> Run backend tests and fix failures. Clearly distinguish tests actually run from tests merely written.

---

## 8. Master Prompt 4 — React UI and real webcam integration

> Build the complete React frontend for SignBridge and connect it to the real FastAPI endpoints. Keep the design clean, modern, responsive, and suitable for a departmental hackathon demonstration.
>
> Pages/sections:
>
> 1. **Home:** project name, concise problem/solution, “Start practising” CTA, supported-class count, and an honest limitation note.
> 2. **Learn:** cards for only the supported classes; each card has label, reference image if available, and a short instruction/source. Never generate an image and falsely claim it is an authoritative ISL reference. If no licensed reference image is available, use a clearly labelled placeholder illustration or text instruction.
> 3. **Practice:** webcam preview, camera permission state, start/stop controls, “Check my sign” button, captured frame preview if useful, prediction result, score label, retry guidance, and loading/error states.
> 4. **Quiz:** simple multiple-choice quiz built from the supported classes; show score and allow restart.
> 5. **Progress:** save completed lessons and quiz scores to `localStorage`; handle unavailable/corrupt localStorage gracefully.
> 6. **About & Sources:** list dataset, paper, licence/attribution, official vocabulary reference if used, supported classes, model limitations, and privacy note.
>
> Webcam requirements:
> - Request permission only after a user action.
> - Explain why camera access is needed.
> - Handle permission denial, no camera, camera already in use, unsupported browser, and stream startup errors.
> - Stop all media tracks when the user leaves Practice or stops the camera.
> - Do not upload continuously. Capture and upload a single frame only after the learner presses “Check my sign”.
> - Avoid storing webcam frames in localStorage or on the server.
> - Show loading feedback while the request is in progress and disable duplicate submissions.
> - Handle network errors, 4xx/5xx API responses, invalid response shapes, model unavailable, and no result.
> - Do not render raw backend error details to the user.
> - Make the API URL configurable with a Vite environment variable and document the local default.
>
> UX and accessibility:
> - Use semantic headings and buttons; labels for controls; keyboard support; visible focus; adequate contrast; responsive mobile layout.
> - Do not use colour alone for correctness.
> - Make the score label clear: “model score”, not “sign-language accuracy”.
> - If the model predicts an unsupported/uncertain class or backend indicates low confidence, ask the user to retry instead of making an authoritative claim.
> - Use the real API. No fake prediction fallback.
>
> Add frontend tests for at least the main UI states and API failure states if the project setup supports them. Run lint/build/tests. Fix issues and list the commands and results.

---

## 9. Master Prompt 5 — End-to-end testing and bug fixing

> Act as a strict QA engineer. Inspect the entire SignBridge repository and test the actual integrated application, not just isolated files.
>
> First read `README.md`, `BUILD_STATUS.md`, and the research/dataset cards. Then:
>
> 1. Install dependencies from the documented clean setup.
> 2. Run backend tests.
> 3. Run frontend lint, tests, and production build.
> 4. Run the backend and frontend and check the health endpoint.
> 5. Verify that model status is correct and class labels match the saved model mapping.
> 6. Verify a real sample image can travel through React/API or a direct API request and receive a real model prediction.
> 7. Verify the live webcam path in a supported browser if you have browser access. If you cannot physically test the webcam, state that clearly and provide a manual verification checklist; do not claim webcam testing succeeded.
> 8. Test denied camera permission, missing camera, backend offline, malformed image, oversized upload, missing model, unknown response shape, slow API, repeated clicks, and navigation away while the camera is active.
> 9. Check for train/test leakage, label mismatch, preprocessing mismatch, and unsubstantiated ISL claims.
> 10. Check that the camera stops when no longer needed and uploaded frames are not stored.
> 11. Fix every reproducible issue you can within scope. Do not suppress errors or weaken tests just to get a green result.
> 12. Re-run relevant checks after fixes.
>
> Create `QA_REPORT.md` containing environment, commands, pass/fail results, tests not run, known bugs, manual steps still needed, and actual model metrics. Use a clear status for each item. Do not write “no bugs” unless the scope of testing is explicitly qualified; a passing test suite does not prove the absence of all bugs.

---

## 10. Master Prompt 6 — Final demo, documentation, and handoff

> Prepare SignBridge for a live departmental hackathon demonstration. Do not add major features now.
>
> Deliverables:
> - Complete `README.md` with prerequisites, setup, training, running frontend/backend, troubleshooting, API endpoints, and test commands.
> - `research/DATASET_CARD.md` with verified dataset source, paper, licence, actual counts, class selection, preprocessing, split strategy, limitations, and attribution.
> - `research/ARCHITECTURE_DECISION.md` explaining why the image or landmark pipeline was chosen.
> - `research/REFERENCES.md` with research paper and official ISL reference links.
> - `MODEL_CARD.md` explaining intended use, supported classes, evaluation methodology and actual results, limitations, and risks.
> - `QA_REPORT.md` with actual test results and anything not tested.
> - `DEMO_SCRIPT.md` for a 2–3 minute judge presentation.
> - `.env.example` only where necessary; no secrets.
>
> Demo script:
> 1. State the learning problem and target users.
> 2. Choose a supported class and show the reference.
> 3. Start the webcam and perform the handshape.
> 4. Show the real model result and score.
> 5. Demonstrate retry/error handling.
> 6. Show the quiz and saved progress.
> 7. Explain the training dataset, evaluation method, current limitations, and next steps.
>
> Final audit:
> - Confirm the app launches from the documented commands on a clean environment as far as available.
> - Confirm no sample/demo prediction is presented as model output.
> - Confirm source attribution and licence notes are visible.
> - Confirm the project never claims to translate full ISL conversations.
> - Confirm model metrics in the presentation exactly match actual evaluation output.
> - Give me the exact final commands to launch the app and a short list of manual checks to perform before presenting.
>
> Do not report a feature as complete if it has not been verified. End with a concise handoff: completed, tested, not tested, known limitations, and launch commands.

---

## 11. Suggested repository structure

Adapt to the chosen model, but keep the project understandable:

```text
signbridge/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── lib/api.ts
│   │   ├── types/
│   │   └── App.tsx
│   ├── package.json
│   └── .env.example
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── schemas.py
│   │   ├── routes/
│   │   └── services/
│   ├── requirements.txt
│   └── tests/
├── ml/
│   ├── inspect_dataset.py
│   ├── train.py
│   ├── evaluate.py
│   └── preprocessing.py
├── data/                 # local only; don't commit raw data by default
├── artifacts/            # trained model and class mapping; document handling
├── research/
│   ├── DATASET_CARD.md
│   ├── ARCHITECTURE_DECISION.md
│   └── REFERENCES.md
├── README.md
├── MODEL_CARD.md
├── QA_REPORT.md
├── BUILD_STATUS.md
└── .gitignore
```

---

## 12. Acceptance checklist — do not call the prototype complete until checked

### Startup and integration
- [ ] Frontend installs and builds.
- [ ] Backend starts from documented instructions.
- [ ] Health endpoint reports model readiness accurately.
- [ ] React calls the correct API URL.
- [ ] CORS works for the local frontend origin.
- [ ] Real model artifact and label mapping load successfully.

### Model and data
- [ ] Dataset source and licence were checked.
- [ ] Selected classes are real dataset labels.
- [ ] Training and inference use identical preprocessing.
- [ ] Evaluation uses held-out data.
- [ ] Reported metrics are generated by the evaluation script.
- [ ] No unsupported claims about ISL translation.
- [ ] Model-unavailable and invalid-input states work.

### Webcam and UX
- [ ] Camera starts only after user action.
- [ ] Permission denial gives a useful message.
- [ ] Camera stops on user action and when leaving practice.
- [ ] Frame upload occurs only when requested.
- [ ] Prediction is from the actual trained model.
- [ ] Loading, retry, server-offline, and invalid-image states work.
- [ ] Quiz and local progress work.
- [ ] Layout is usable on the presentation laptop.

### Safety, privacy, and submission
- [ ] No raw webcam frames are saved by default.
- [ ] No personal data or secrets are committed.
- [ ] Source/licence attribution is present.
- [ ] README launch instructions are tested.
- [ ] QA report distinguishes tested and untested items.
- [ ] Demo video or backup screenshots are ready in case the camera fails.

---

## 13. Three-day priority rules

**P0 — absolutely required:** dataset verified, one model trained, FastAPI prediction endpoint, React webcam capture, real prediction displayed, local launch instructions.

**P1 — should have:** reference/lesson cards, retry and error states, basic quiz, source attribution, basic evaluation report.

**P2 — only if time remains:** progress dashboard, animation, advanced visual comparisons, deployment, extra classes, polished charts.

If time becomes critically short, remove P2 features rather than replacing the real model with hard-coded predictions.

## 14. Final reminder for the coding agent

The objective is a **small, honest, working prototype**. The app should show one real inference path end-to-end, cite its training data, and handle failure clearly. A clean UI is valuable, but a smaller model that genuinely runs is more convincing than an elaborate interface with fake AI.


---

## 15. Explicit architecture contract (read before coding)

This section is the authoritative architecture for the prototype. If any earlier section conflicts with it, follow this section.

### 15.1 Selected runtime architecture

**Use one pipeline only: image classification.** The first dataset is a set of labeled images, so do not insert MediaPipe landmarks into the training pipeline unless the team explicitly changes the architecture after verifying that the dataset is unsuitable.

```text
                         OFFLINE / TRAINING TIME
┌────────────────────┐
│ Downloaded dataset │
│ class-labelled     │
│ images             │
└─────────┬──────────┘
          v
┌────────────────────┐
│ Dataset inspector   │───> DATASET_CARD.md
│ labels, counts,     │
│ corrupt files       │
└─────────┬──────────┘
          v
┌────────────────────┐
│ Shared preprocessing│
│ RGB, resize, scale  │
└─────────┬──────────┘
          v
┌────────────────────┐
│ Train compact image│
│ classifier         │
└─────────┬──────────┘
          v
┌────────────────────────────┐
│ Model artifact + labels +  │
│ preprocessing config       │
└────────────┬───────────────┘
             │ loaded at API startup
             v
                         LIVE / DEMO TIME
┌────────────────────┐
│ React + Vite UI    │
│ Learn / Practice / │
│ Quiz / Sources     │
└─────────┬──────────┘
          │ user presses "Check my sign"
          v
┌────────────────────┐
│ Browser webcam     │
│ captures ONE frame │
└─────────┬──────────┘
          │ multipart/form-data image upload
          v
┌────────────────────┐
│ FastAPI            │
│ validate image and │
│ size/content       │
└─────────┬──────────┘
          v
┌────────────────────┐
│ Shared preprocessing│
│ same as training   │
└─────────┬──────────┘
          v
┌────────────────────┐
│ Loaded classifier  │
│ predicts class     │
└─────────┬──────────┘
          v
┌────────────────────┐
│ JSON response      │
│ label + score +    │
│ model version      │
└─────────┬──────────┘
          v
┌────────────────────┐
│ React result panel │
│ prediction, score, │
│ retry/error state  │
└────────────────────┘
```

### 15.2 Responsibilities by component

- **React frontend:** navigation, lesson/reference cards, camera permission and lifecycle, single-frame capture, API call, result display, quiz, local progress, accessible error states.
- **FastAPI backend:** health/status, supported classes, upload validation, inference endpoint, model loading once at startup, shared preprocessing, structured errors.
- **ML training code:** dataset inspection, class filtering, split handling, training, evaluation, saving the model and exact label mapping.
- **Artifacts:** model weights/file, label-index mapping, preprocessing configuration, training metadata. The model must not rely on the current working directory; use paths relative to the backend/project configuration.
- **Research docs:** source URL, licence, citation, classes selected, counts, splits, metrics, limitations, and any mismatch between dataset labels and official ISL references.

### 15.3 API contract — frontend and backend must agree exactly

`GET /api/health`

```json
{
  "status": "ok",
  "model_ready": true,
  "model_version": "local-demo"
}
```

`GET /api/classes`

```json
{
  "classes": [
    {"label": "A", "display_name": "A"}
  ]
}
```

The example class is illustrative only. Return only labels present in the verified model.

`POST /api/predict`
- Request: `multipart/form-data`, field name `file`, one image.
- Success response:

```json
{
  "label": "A",
  "score": 0.87,
  "score_type": "model_probability",
  "message": "Prediction completed",
  "model_version": "local-demo"
}
```

The example values are illustrative, not a result. Set `score_type` according to the model: use `model_probability` only if the model actually returns a probability; otherwise use `model_score`. If no meaningful score is available, allow `score: null`. Never hard-code an example prediction into the production path.

- Error response:

```json
{
  "error": {
    "code": "INVALID_IMAGE",
    "message": "Please capture a valid image and try again."
  }
}
```

Keep errors consistent. Do not send stack traces or internal paths to the browser.

### 15.4 State transitions the UI must implement

1. `camera_idle` → user clicks Start camera.
2. `camera_starting` → permission request and stream initialization.
3. `camera_ready` → live preview visible.
4. `predicting` → one frame captured and request in progress; prevent duplicate requests.
5. `result` → show the real label and appropriately named score.
6. `retry` → camera denied, no frame, invalid image, low score according to a validated threshold, network/API failure, or no model.
7. Stop camera tracks when the user stops the camera or leaves Practice.

The app must not say a sign is “correct” just because the classifier outputs a class. In practice mode, compare the prediction with the learner's selected target and describe it as a model match, not a definitive linguistic judgement.

### 15.5 Data flow and class consistency

- Training class order and inference label mapping must be saved together.
- The API's `/api/classes` response must be derived from that saved mapping, not separately hard-coded.
- The frontend must use the API's class list or a verified mapping generated from the same source.
- Training and inference must call the same preprocessing implementation.
- Fail startup with a useful message if the model and label mapping disagree.
- Keep original train/validation/test splits where possible. If the dataset's split cannot be trusted or lacks signer metadata, document the limitation; do not claim signer-independent generalization.
- A webcam image may look different from dataset images. Test the actual webcam path early. If performance is poor, reduce the class count or improve capture/preprocessing rather than hiding the issue.

---

## 16. Direct dataset download links (verified repository file paths)

**Recommended first download for this three-day prototype: RealSign `Dataset.zip`.** The repository lists a 26-class alphabet image dataset and its README describes train/test/validation folders. GitHub currently identifies the archive as stored using Git LFS and approximately 626 MB, so allow time and disk space for the download. Repository: https://github.com/RealSign62/RealSign-Indian-Sign-Language-Dataset. Dataset README and licence should be checked before use.

- **Direct archive URL:** https://github.com/RealSign62/RealSign-Indian-Sign-Language-Dataset/raw/refs/heads/main/Dataset.zip
- **Dataset file page:** https://github.com/RealSign62/RealSign-Indian-Sign-Language-Dataset/blob/main/Dataset.zip
- **README / class and split description:** https://github.com/RealSign62/RealSign-Indian-Sign-Language-Dataset#readme
- **Licence file:** https://github.com/RealSign62/RealSign-Indian-Sign-Language-Dataset/blob/main/LICENSE

**Alternative image dataset:** Ayesha Hannure's Indian Sign Language Alphabet Dataset repository describes 26 alphabet classes and approximately 12,700 images. Its image archive is listed at about 115 MB; the repository also provides a CSV archive. Verify its current licence and contents before using it.

- **Direct image archive URL:** https://github.com/ayesha-hannure/Indian-Sign-Language-dataset/raw/refs/heads/main/dataset_ISL.zip
- **Direct CSV archive URL:** https://github.com/ayesha-hannure/Indian-Sign-Language-dataset/raw/refs/heads/main/csv_ISL.zip
- **Dataset repository and README:** https://github.com/ayesha-hannure/Indian-Sign-Language-dataset
- **Licence file:** https://github.com/ayesha-hannure/Indian-Sign-Language-dataset/blob/main/LICENSE

**More complex video dataset (not recommended for the first three-day attempt): INCLUDE**
- **Dataset record and download instructions:** https://zenodo.org/records/4010759
- **Metadata and video-path table:** https://huggingface.co/datasets/ai4bharat/INCLUDE
- **Paper:** https://doi.org/10.1145/3394171.3413528

INCLUDE's Hugging Face repository primarily supplies metadata; the actual videos are downloaded from Zenodo using the instructions in its dataset card. It is an isolated-sign video dataset and requires more preprocessing than the alphabet image datasets.

**Do not download all of these.** Choose RealSign first; if the large LFS archive is too slow or inaccessible, try the Ayesha Hannure image archive. Before training, inspect the actual labels, sample images, licence, and class counts. Do not claim that a community dataset is government-official. Use ISLRTC as the official vocabulary/reference resource, not as a ready-made training archive.

