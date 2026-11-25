# MASTER PLAN: E-AYURVEDIC AI DOCTOR SYSTEM
## Comprehensive AI-Powered Ayurvedic Healthcare, Patient Assistance and Online Doctor Consultation Platform

### 1. Executive Summary & Project Vision
The **E-Ayurvedic AI Doctor System** is an enterprise-grade, full-stack, cross-platform healthcare ecosystem developed as a CSE final-year major project. It bridges traditional Ayurvedic wisdom (Ashtanga Hridaya, Charaka Samhita, Sushruta Samhita) with modern artificial intelligence, secure telemedicine, and clinical workflow management.

The system delivers a unified healthcare experience across three client platforms:
1. **Web Portal (Desktop, Tablet, Mobile Responsive)** built with Next.js, React, Tailwind CSS, and TypeScript.
2. **Android Application** built with React Native and Expo (Expo Router).
3. **iOS Application** built with React Native and Expo (Expo Router).

All clients connect to a single centralized backend (Node.js, Express, TypeScript) backed by MongoDB Atlas, a custom RAG (Retrieval-Augmented Generation) Ayurvedic knowledge base, WebRTC video calling, secure RBAC authentication, and automated notifications.

---

### 2. High-Level System Architecture
```
                                 ┌─────────────────────────┐
                                 │   Next.js Web Portal    │
                                 │  (Desktop/Tablet/Mobile)│
                                 └────────────┬────────────┘
                                              │
    ┌─────────────────────────┐               │               ┌─────────────────────────┐
    │   Android Native App    ├───────────────┼───────────────┤    iOS Native App       │
    │   (React Native/Expo)   │               │               │   (React Native/Expo)   │
    └─────────────────────────┴───────────────┼───────────────┴─────────────────────────┘
                                              │ REST / WebSockets / WebRTC
                                              ▼
                        ┌───────────────────────────────────────────┐
                        │       Centralized Backend Engine          │
                        │    (Node.js, Express, TypeScript)         │
                        │  - JWT Auth & RBAC (Patient/Doctor/Admin) │
                        │  - Rate Limiting, Helmet, CORS, Audit     │
                        └───────┬───────────┬───────────┬───────────┘
                                │           │           │
           ┌────────────────────┘           │           └────────────────────┐
           ▼                                ▼                                ▼
┌───────────────────────┐       ┌───────────────────────┐       ┌───────────────────────┐
│     MongoDB Atlas     │       │     AI / RAG Engine   │       │ External Integrations │
│  - 22 Collections     │       │  - LLM API            │       │  - WebRTC Signaling   │
│  - Mongoose Schemas   │       │  - Ayurvedic Vectors  │       │  - Cloudinary Storage │
│  - Strict Validation  │       │  - Plant ID / Vision  │       │  - Razorpay Gateway   │
│  - Indexed Queries    │       │  - Safety Guardrails  │       │  - Push & Email Svc   │
└───────────────────────┘       └───────────────────────┘       └───────────────────────┘
```

---

### 3. Phased Implementation Roadmap

- **Phase 1: Workspace Inspection, Architecture & Monorepo Setup**
  - Establish monorepo structure (`apps/backend`, `apps/web`, `apps/mobile`, `packages/types`, `packages/validation`, `packages/shared`, `docs/`).
  - Initialize permanent documentation and feature checklist.
  - Set up build tooling, TypeScript configs, and shared code packages.

- **Phase 2: Backend Setup, Database Connection & Authentication**
  - Set up Express server with TypeScript, environment validation, logging, and error handling.
  - Implement MongoDB database connection with automatic reconnection and fallback.
  - Implement full JWT authentication with access and refresh tokens, bcrypt password hashing, email verification tokens, and role-based access control (RBAC).

- **Phase 3: Patient, Doctor & Admin Role Systems**
  - Define user registration, login, profile management, and account deactivation.
  - Mandatory doctor qualification submission and administrative verification gate.
  - Protected admin routes with immutable privilege boundaries (no self-registration as admin).

- **Phase 4: Responsive Website & Mobile Application Foundation**
  - Web: Next.js 14+ App Router, Tailwind CSS, accessible components, theme tokens (Ayurvedic green, earthy accents).
  - Mobile: Expo Router, cross-platform navigation, cohesive Ayurvedic theme.
  - Shared API client layer connecting both web and mobile to the centralized backend.

- **Phase 5: Patient Dashboard & Health Records**
  - Interactive patient dashboard displaying real data (upcoming appointments, recent assessments, health metrics).
  - Medical health record management (EHR): conditions, allergies, current medications, report uploads with Cloudinary/local fallback.

- **Phase 6: AI Assistant, RAG Knowledge Base & Multilingual Support**
  - Conversational AI assistant grounded in classical Ayurvedic texts (Charaka & Sushruta Samhita concepts).
  - Semantic search and context retrieval engine with strict clinical safety disclaimers and emergency symptom red-flag detection.
  - Multilingual support for English, Hindi, and Kannada.

- **Phase 7: Prakriti Assessment & Symptom Information System**
  - Validated questionnaire engine calculating Vata, Pitta, and Kapha constitution scores.
  - Symptom analysis module with severity, duration, dosha imbalance mapping, and urgent medical escalation.

- **Phase 8: Doctor Profiles, Verification & Appointment Management**
  - Doctor profiles with specializations, experience, registration numbers, and weekly availability slots.
  - Appointment booking workflow: slot selection, conflict prevention, doctor acceptance/rejection, cancellation, and rescheduling.

- **Phase 9: Real Video Consultation**
  - WebRTC peer-to-peer audio/video calling with signaling server.
  - Session verification linked directly to authorized appointment IDs, in-call controls (mic, camera, end call).

- **Phase 10: Medicine & Medicinal Plant Information**
  - Curated database of Ayurvedic formulations (name, formulation, ingredients, traditional indications, precautions, references).
  - Image-based medicinal plant identification powered by vision AI, detailing botanical names, traditional uses, and safety warnings.

- **Phase 11: Diet, Lifestyle & Educational Content**
  - Dinacharya (daily regimen) and Ritucharya (seasonal regimen) guides.
  - Dosha-specific diet recommendations and evidence-grounded wellness articles.

- **Phase 12: Notification System & Payment Gateway**
  - Centralized notification dispatcher for appointments, reminders, and verification updates.
  - Razorpay order creation and signature verification for consultation fees with graceful unconfigured fallback.

- **Phase 13: Administrator Dashboard**
  - Complete control center: patient & doctor metrics, pending doctor qualification verification, user moderation, audit logs, and AI query monitoring.

- **Phase 14: Security, Privacy & Compliance**
  - Adherence to India's Digital Personal Data Protection (DPDP) Act and Telemedicine Practice Guidelines.
  - Rate limiting, sanitized inputs, encrypted storage references, security headers.

- **Phase 15: Quality Assurance & Testing Suite**
  - Unit tests for validation, models, and calculation engines.
  - Integration tests for auth, appointments, and AI endpoints.
  - Build validation across Web, Mobile, and Backend.

- **Phase 16: Deployment & Build Preparation**
  - Deployment configurations for Vercel (Web), Render/Docker (Backend), and EAS Build configs (Android/iOS).

---

### 4. Required External Services & API Keys
1. **MongoDB Atlas**: Database connection URI (`MONGODB_URI`).
2. **AI / LLM API**: Gemini API key (`GEMINI_API_KEY`) or OpenAI compatible endpoint for RAG and plant vision.
3. **Cloud Storage**: Cloudinary (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`) or local secure disk storage fallback.
4. **Email Service**: SMTP credentials (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) or SendGrid.
5. **Payment Gateway**: Razorpay (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`).
6. **Push Notifications**: Firebase / Expo Push Service (`EXPO_ACCESS_TOKEN`).
