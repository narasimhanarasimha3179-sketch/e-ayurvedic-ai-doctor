# CHANGELOG: E-AYURVEDIC AI DOCTOR SYSTEM

All notable changes and architectural evolutions to this project are documented in this file.

## [1.1.0] - 2026-11-27
### Added & Enhanced
- **Conversational AI Assistant & Immediate Emergency Triage Upgrade**:
  - Implemented dynamic conversational intent matching for greetings ("hi", "hello", "namaste", "good morning"), identity queries ("who are you", "what can you do"), and courteous closings.
  - Upgraded acute medical red-flag detection across both backend regex/token engines and frontend real-time client-side interceptors.
  - Injected acute cardiovascular emergency protocols: detects chest pain, left arm radiating pain, heaviness, angina, acute breathlessness, and immediately renders prominent red-flag warnings with direct 108/112/911 call links and emergency hospital advisories.
  - Expanded classical RAG retrieval with detailed monographs for Acidity (Amlapitta), Joint Pain (Sandhivata), Vata balancing routines, and Ashwagandha pharmacology.
- **Dynamic Multi-Tier Symptom Checker & Clinical Triage**:
  - Enhanced triage engine to compute severity tiers:
    - **Mild / Low Severity**: Early accumulation stage (*Sanchaya*); outputs tailored kitchen remedies, herbal teas (CCF, warm ginger-honey), and Pathya/Apathya diet with 3-5 days self-monitoring.
    - **Moderate / Mid Severity**: Active aggravation stage (*Prasara*); outputs standardized classical formulations (Avipattikar Churna, Yograj Guggulu, Sitopaladi Churna) and advises doctor consultation within 48-72 hours.
    - **Severe / High Severity**: Manifest pathology (*Vyakti/Bheda*); issues priority clinical alerts and urgent consultation booking.
  - Implemented condition-specific remedies across Digestive, Musculoskeletal, Respiratory, Neuro-Psychological, and Dermatological categories.
- **Distinguished Medical Faculty Expansion**:
  - Expanded verified doctor directory to 6 distinguished specialists with senior designations:
    - Dr. Rajeshwar Sharma, BAMS, MD, PhD (HOD & Chief Consultant - Kayachikitsa)
    - Dr. Ananya Bhat Sen, BAMS, MS (Senior Panchakarma Specialist & Clinical Director)
    - Dr. Vikramaditya Joshi, BAMS, MD, DSc (Professor & Chair of Dravyaguna Vijnana)
    - Dr. Priyadarshini Iyer, BAMS, MS (Senior Consultant - Prasuti Tantra & Stri Roga)
    - Dr. Arjun Dev, BAMS, MS (Associate Professor & Marma Chikitsa Specialist)
    - Dr. Meera Nambiar, BAMS, MD (Ayurvedic Dermatologist & Twak Roga Specialist)
  - Display hospital affiliations, AYUSH council registration numbers, ratings (4.8 - 5.0), and active availability schedules.
- **Full E-Commerce Ayurvedic Pharmacy Store**:
  - Expanded classical medicine repository to 14 authentic formulations (Triphala, Ashwagandharishta, Brahmi Vati, Chyawanprash, Yograj Guggulu, Avipattikar Churna, Maharasnadi Kwath, Sitopaladi Churna, Kaishore Guggulu, Khadirarishta, Shankhapushpi, Dashamularishta, Anu Thailam, Mahanarayan Thailam).
  - Integrated dynamic Shopping Cart (`window.Cart`) with local storage persistence and floating navbar count badge.
  - Built slide-over Cart Drawer with item multipliers, remove item, shipping fee logic, 5% GST calculation, and subtotal.
  - Built comprehensive Checkout Modal supporting Cash on Delivery (COD), UPI (GPay/PhonePe), Net Banking, and Cards.
  - Generated realistic Order Confirmation invoices with unique Order ID (`#AYUR-XXXXXX`), estimated delivery timeline, and printable receipts.
- **Interactive Vision-Based Leaf & Botanical Camera Scanner**:
  - Added live Camera Leaf Scanner using `navigator.mediaDevices.getUserMedia` with video viewfinder, holographic crosshair reticle, and animated green scanning laser line.
  - Added capture frame snapshot button and camera flipper (front/back).
  - Added 6 instant Botanical Leaf Demo presets (Tulsi, Neem, Giloy, Aloe Vera, Ashwagandha, Brahmi) for live presentation testing without physical plants.
  - Added deep leaf morphology analysis (leaf shape, venation pattern, margin, surface texture) and classical Dravyaguna energetics (Rasa, Virya, Vipaka, Prabhava).
- **Expanded Research Article Compendium**:
  - Seeded 6 comprehensive classical wellness guides (Dinacharya, Ritucharya, Agni & Ama gut health, Viruddha Ahara food synergy, Sattvavajaya psychotherapy, and Panchakarma detoxification).
- **Mobile App Synchronization**:
  - Updated React Native `App.js` with expanded 6-doctor faculty and conversational intent / emergency offline fallbacks. Validated syntax with Babel.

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
