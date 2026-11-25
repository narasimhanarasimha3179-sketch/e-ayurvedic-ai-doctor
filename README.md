# E-AYURVEDIC AI DOCTOR SYSTEM
> **An AI-Powered Ayurvedic Healthcare, Patient Assistance and Online Doctor Consultation Platform**
> *Final-Year Computer Science and Engineering Major Project*

---

## 🌿 Project Overview
The **E-Ayurvedic AI Doctor System** is a production-oriented telemedicine and clinical intelligence platform. It merges classical Ayurvedic sciences (Tridosha theory, Dravyaguna, Dinacharya) with modern full-stack web and mobile architectures, Retrieval-Augmented Generation (RAG) AI, and WebRTC video conferencing.

The platform provides a seamless experience across:
- **Web App**: Responsive desktop, tablet, and mobile interface built with Next.js and Tailwind CSS.
- **Mobile Apps**: Cross-platform native Android and iOS applications built with React Native and Expo Router.
- **Backend API**: Centralized RESTful API built with Node.js, Express, and TypeScript.
- **Database**: MongoDB Atlas with 22 dedicated collections, indexing, and strict schema validation.
- **AI/RAG Engine**: Grounded intelligence retrieval referencing verified classical Ayurvedic texts, accompanied by strict clinical safety guardrails and red-flag emergency detection.

---

## 🏛️ Monorepo Architecture
```
e-ayurvedic-ai-doctor/
├── apps/
│   ├── web/             # Next.js 14 Web Portal
│   ├── mobile/          # Expo React Native App (Android/iOS)
│   └── backend/         # Express.js API & WebRTC Signaling
├── packages/
│   ├── types/           # Shared TypeScript interfaces & enums
│   ├── validation/      # Shared Zod validation schemas
│   └── shared/          # Shared constants, helpers & utilities
└── docs/                # Comprehensive documentation suite
```

---

## 🚀 Key Modules
1. **Multi-Role RBAC**: Distinct interfaces for **Patients**, **Ayurvedic Doctors**, and **Administrators**.
2. **Doctor Verification Gate**: Administrative review of medical degrees and State Council registrations before consultation permissions are granted.
3. **Prakriti Assessment Engine**: Deterministic Ayurvedic questionnaire evaluating Vata, Pitta, and Kapha constitutional percentages.
4. **AI Symptom Checker & Red-Flag Escalation**: Maps user-reported symptoms to dosha imbalances and immediately alerts on critical emergency indicators.
5. **RAG-Powered Ayurvedic Assistant**: Context-aware educational assistant querying classical references (Charaka, Sushruta, Ashtanga Hridaya).
6. **Appointment & Scheduling Engine**: Conflict-free slot booking, doctor acceptance/rejection, cancellation, and rescheduling.
7. **WebRTC Video Consultations**: Real-time peer-to-peer secure audio/video appointments.
8. **Medicinal Plant Identifier**: AI-assisted vision recognition for Ayurvedic botanicals.
9. **Ayurvedic Medicine Directory**: Comprehensive monographs of classical formulations, dosage guidelines, and safety contraindications.
10. **Multilingual Localization**: Native support for English, Hindi (हिन्दी), and Kannada (ಕನ್ನಡ).

---

## 📖 Permanent Documentation Links
- [Master Plan](docs/MASTER_PLAN.md)
- [Feature Checklist](docs/FEATURE_CHECKLIST.md)
- [Project Progress](docs/PROJECT_PROGRESS.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [REST API Documentation](docs/API_DOCUMENTATION.md)
- [Security & Compliance](docs/SECURITY.md)
- [Testing Strategy](docs/TESTING.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Changelog](docs/CHANGELOG.md)

---

## 🛠️ Quick Start

### 1. Installation
```bash
# Clone the repository
git clone <repo-url>
cd e-ayurvedic-ai-doctor

# Install dependencies across all workspaces
npm install
```

### 2. Environment Setup
```bash
cp .env.example apps/backend/.env
# Edit apps/backend/.env with your MongoDB URI and API keys
```

### 3. Run Development Servers
```bash
# Start Backend
npm run dev:backend

# Start Web Portal
npm run dev:web

# Start Mobile App
npm run dev:mobile
```
