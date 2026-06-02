# MedDose

AI-powered medication assessment and dosage guidance app. Users complete a dynamic 15-step health questionnaire, and the backend constructs a structured prompt sent to Google Gemini to generate evidence-based dosage recommendations with step-by-step reasoning.

Built as a mobile-first application with a React Native frontend and a Node.js/Express backend.

---

## How It Works

1. User signs up and verifies their email via a 6-digit code
2. Authenticated user starts a Daily Assessment
3. A dynamic 15-step questionnaire adapts in real time based on inputs — prescription status, prior side effects, vitals, mood, recent meals, sleep quality, and symptoms
4. Assessment data and user profile (age, weight, conditions) are sent to `POST /api/calculate-dosage`
5. The backend constructs a structured prompt and calls the Gemini API; the model validates the medication, calculates a safe dose using weight-based formulas, and returns strict JSON with step-by-step reasoning
6. Results are displayed to the user and the interaction is logged to MongoDB for audit history

---

## Technical Highlights

**Resilient dual-model AI gateway**
The Gemini integration uses native fetch with AbortSignal.timeout (30s) rather than a third-party SDK. The primary model (gemini-2.0-flash) is wrapped in a try/catch; on timeout or 503, it automatically falls back to gemini-2.5-flash. Safety settings are injected directly into the payload to prevent generation of dangerous medical content.

**Prompt engineering for structured output**
The prompt separates a validation phase (is this a real medication?) from a calculation phase (compute dose based on weight). The model is constrained to output strict JSON and must show its mathematical work explicitly — standardizing weight to kg, applying adult dosage factors — making the output parseable and auditable.

**Dynamic conditional questionnaire (DailyAssessmentFlow.tsx)**
The steps array is recalculated dynamically based on real-time state. For example, entering a prescription medication injects a prescribed dosage step; prior use injects a side effects step. The UI step counter remains stable while the underlying array mutates, which required careful state management to avoid navigation inconsistencies.

**Custom authentication from scratch**
Full JWT/bcrypt auth with email verification via nodemailer — no Firebase or Auth0. Includes password reset flow, token expiry, and rate limiting on all auth endpoints.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Mobile | React Native 0.79, Expo 53, React Navigation v6 |
| Styling | Styled-Components v6 |
| Backend | Node.js 18, Express v4 |
| Database | MongoDB Atlas, Mongoose v7 |
| Auth | JWT v9, bcryptjs v2 |
| Email | Nodemailer v7 (Gmail) |
| AI | Google Gemini 2.0 Flash / 2.5 Flash (native fetch) |
| Security | express-rate-limit, helmet |

---

## Known Limitations

**LLM math reliability:** Using a generative model for deterministic drug dosage calculations is architecturally risky — LLMs can hallucinate arithmetic. The correct production architecture would use a deterministic JavaScript calculation engine for the math, with the LLM used only for medication validation and contraindication summarization.

**Monolithic backend:** `backend/server.js` is ~1,000 lines combining routes, auth, models, and the AI controller. A production version would separate these into `/routes`, `/controllers`, `/services`, and `/models`.

**State management:** The frontend passes `assessmentData` via prop-drilling through the questionnaire flow rather than a dedicated state manager like Zustand or Redux.

---

## Running Locally

**Prerequisites:** Node.js 18+, MongoDB Atlas cluster, Google AI Studio API key, Expo CLI

```bash
# Backend
cd backend
cp .env.example .env
# Fill in your credentials
npm install
npm start

# Mobile
cd mobile
npm install
npx expo start
```

---

## Note

This is a sanitized portfolio version of a client project. Proprietary branding, client-specific business logic, and identifying information have been removed. The authentication system, AI integration architecture, and dynamic form engine represent my own engineering work.