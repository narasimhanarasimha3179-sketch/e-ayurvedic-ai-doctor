# CHANGELOG: E-AYURVEDIC AI DOCTOR SYSTEM

All notable changes and architectural evolutions to this project are documented in this file.

## [1.0.0] - 2026-11-25
### Added
- Complete Monorepo structure (`apps/backend`, `apps/web`, `apps/mobile`, `packages/shared`, `packages/types`, `packages/validation`, `docs/`).
- Permanent documentation suite (10 documents covering master plan, architecture, database schemas, REST APIs, security, testing, deployment, and checklist).
- Centralized Express Backend (`apps/backend`):
  - JWT authentication (15m access token, 7d refresh token, bcrypt password hashing).
  - Role-based authorization for Patients, Doctors, and Administrators.
  - Doctor verification gatekeeper requiring administrative approval before taking consultations.
  - 22 MongoDB collection schemas & models with type safety, indexes, and constraints.
  - WebRTC WebSocket signaling server for peer-to-peer video consultations.
  - Classical Ayurvedic RAG retrieval engine citing Charaka Samhita and Sushruta Samhita.
  - Red-flag medical emergency detection rule engine.
  - Conflict-free appointment booking and doctor scheduling.
  - Live calculated administrator dashboard metrics and immutable security audit logs.
- Cross-Platform Responsive Web Application (`apps/web`):
  - Modern Ayurvedic green theme (`#1b5e20`, `#2e7d32`, `#e8f5e9`).
  - Home landing page with classical Ayurveda grounding.
  - AI Ayurvedic Doctor Assistant with RAG citations, emergency alerts, and voice input/output.
  - Prakriti Assessment module with live 8-dimension scoring and animated Tridosha gauges.
  - Symptom information checker with dosha imbalance mapping.
  - Verified doctor directory with specialization filters and appointment booking modal.
  - WebRTC video consultation room with camera, microphone, timer, and prescription viewing.
  - Ayurvedic medicine directory with monographs, dosage notes, and contraindications.
  - Vision-based medicinal plant identification with Dravyaguna properties and botanical cautions.
  - Patient dashboard with EHR health record upload and prescription viewer.
  - Doctor clinic dashboard with consultation note builder and weekly availability manager.
  - Administrator control console with doctor verification gate and audit logs.
  - Native multilingual engine for English, Hindi (हिन्दी), and Kannada (ಕನ್ನಡ).
- Cross-Platform Mobile Application (`apps/mobile`):
  - React Native and Expo app for Android and iOS.
  - Bottom tab navigation (Home, AI Doctor, Prakriti, Consult Doctors, Health Records).
  - Configured `app.json` with permissions (`CAMERA`, `RECORD_AUDIO`, `INTERNET`) and `eas.json` for Android APK and iOS builds.
- Automated Testing Suite:
  - Unit tests for validation, Prakriti scoring, and emergency symptom detection.
  - Integration tests covering all backend REST API endpoints.
  - 100% test pass rate with zero errors.
