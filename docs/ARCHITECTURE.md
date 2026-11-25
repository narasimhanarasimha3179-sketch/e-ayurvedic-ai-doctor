# ARCHITECTURE: E-AYURVEDIC AI DOCTOR SYSTEM

## 1. System Overview
The **E-Ayurvedic AI Doctor System** is designed with a modern clean layered architecture separating client interfaces, business logic, persistence, and intelligence services.

```
+---------------------------------------------------------------------------------------+
|                                    CLIENT APPLICATIONS                                 |
|  +----------------------------------+        +-------------------------------------+  |
|  | Next.js Web App (Desktop/Mobile) |        | Expo Native App (Android & iOS)     |  |
|  | - React 18 / Tailwind CSS        |        | - React Native / Expo Router        |  |
|  | - Multilingual UI (EN, HI, KN)   |        | - Cross-platform native components  |  |
|  +-----------------+----------------+        +------------------+------------------+  |
+--------------------+--------------------------------------------+---------------------+
                     |                                            |
                     | HTTPS / REST APIs / WebSockets             |
                     v                                            v
+---------------------------------------------------------------------------------------+
|                                   CENTRAL API GATEWAY                                 |
|  Express.js Server (Node.js + TypeScript)                                             |
|  - Middleware: Helmet, CORS, Rate Limiters, Morgan, Compression, JWT Auth, RBAC      |
+---------------------------------------------------------------------------------------+
|                                  CORE BUSINESS MODULES                                 |
|  - Auth & RBAC (Patient, Doctor, Admin)                                               |
|  - Doctor Verification & Credential Gatekeeper                                        |
|  - Appointment Booking & Conflict Resolver Engine                                     |
|  - Medical Records (EHR) & Document Encryption Layer                                  |
|  - WebRTC Peer Signaling Server                                                       |
|  - Prakriti Assessment Deterministic Scoring Engine                                   |
|  - Symptom Triage & Red-Flag Escalation Engine                                        |
|  - Medicine & Medicinal Plant Catalog Services                                        |
|  - Notifications & Payment Handlers (Razorpay)                                        |
+---------------------------------------------------------------------------------------+
|                                   INTELLIGENCE / RAG LAYER                            |
|  - Classical Ayurvedic Knowledge Base (Charaka, Sushruta, Ashtanga Hridaya)           |
|  - Vector Embeddings & In-Memory / Atlas Semantic Retriever                           |
|  - LLM Grounding & Prompt Sanitizer with Clinical Safety Guardrails                   |
|  - Vision AI Plant Identification & Match Evaluator                                   |
+---------------------------------------------------------------------------------------+
|                                     DATA & STORAGE                                    |
|  - MongoDB Atlas (22 Collections, Strict Mongoose Schemas & Indexes)                  |
|  - Cloudinary / Local Disk Object Storage for Reports & Plant Images                  |
+---------------------------------------------------------------------------------------+
```

## 2. Directory Structure & Monorepo Organization
```
e-ayurvedic-ai-doctor/
├── apps/
│   ├── backend/             # Express.js REST API & WebRTC Signaling
│   ├── web/                 # Next.js 14 Web Application
│   └── mobile/              # Expo React Native App (Android/iOS)
├── packages/
│   ├── types/               # Shared TypeScript models, enums & interfaces
│   ├── validation/          # Shared Zod validation schemas
│   └── shared/              # Shared constants, helpers & formatting utilities
├── docs/                    # Permanent architectural & tracking documents
├── package.json             # Root monorepo workspace configuration
└── README.md
```

## 3. Technology Rationale
- **Next.js & React**: High performance, server-side rendering capability for informational pages (Ayurvedic herbs, articles), and client rendering for secure dashboards.
- **React Native & Expo**: Single TypeScript codebase compiling directly to native Android and iOS applications with camera, file upload, and push notification access.
- **Express.js & TypeScript**: Predictable, robust RESTful APIs with strict compile-time types matching frontend schemas.
- **MongoDB Atlas**: Highly flexible document model suited for dynamic medical records, questionnaire schemas, and nested consultation notes.
- **RAG Architecture**: Prevents LLM hallucinations by grounding responses strictly within validated Ayurvedic texts, appending references and safety disclaimers.
