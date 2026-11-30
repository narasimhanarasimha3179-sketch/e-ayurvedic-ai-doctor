# E-AYURVEDIC AI DOCTOR SYSTEM
> **An AI-Powered Ayurvedic Healthcare, Patient Assistance and Online Doctor Consultation Platform**  
> *Final-Year Computer Science and Engineering Major Project*

---

## 🌐 Live Access & Deployment Links
- **📦 GitHub Repository**: [https://github.com/narasimhanarasimha3179-sketch/e-ayurvedic-ai-doctor](https://github.com/narasimhanarasimha3179-sketch/e-ayurvedic-ai-doctor)
- **🌍 Live Web Portal (GitHub Pages)**: [https://narasimhanarasimha3179-sketch.github.io/e-ayurvedic-ai-doctor/](https://narasimhanarasimha3179-sketch.github.io/e-ayurvedic-ai-doctor/)
- **🚀 Live Cloud Portal (Direct Tunnel)**: [https://e-ayurveda-portal.loca.lt](https://e-ayurveda-portal.loca.lt)
- **📡 Central API Backend**: [https://e-ayurveda-api.loca.lt/api/v1](https://e-ayurveda-api.loca.lt/api/v1)
- **📱 Standalone Android APK Direct Download**: [Download E-Ayurveda APK (v1.0.0)](https://expo.dev/artifacts/eas/-on3o0KsBcqaAvI2caLPjPGsXEp3r0hOlEINLmBU2No.apk)
- **📋 EAS Cloud Build Details**: [https://expo.dev/accounts/narasimha3179/projects/e-ayurvedic-ai-doctor/builds/1f373bd9-d334-461d-86e2-659fb96effdb](https://expo.dev/accounts/narasimha3179/projects/e-ayurvedic-ai-doctor/builds/1f373bd9-d334-461d-86e2-659fb96effdb)
- **⚡ Instant Mobile App (Expo Go)**: `exp://10.173.71.144:8085`

---

## 🌿 Project Overview
The **E-Ayurvedic AI Doctor System** is a production-oriented telemedicine and clinical intelligence platform. It merges classical Ayurvedic sciences (*Tridosha* theory, *Dravyaguna*, *Dinacharya*, *Ritucharya*) with modern full-stack web and mobile architectures, Retrieval-Augmented Generation (RAG) AI, and WebRTC video conferencing.

The platform provides a unified healthcare ecosystem across:
- **Web App**: Responsive desktop, tablet, and mobile interface built with Next.js and Tailwind CSS.
- **Mobile Apps**: Cross-platform native Android and iOS applications built with React Native and Expo Router.
- **Backend API**: Centralized RESTful API built with Node.js, Express, and TypeScript with automatic port fallback.
- **Database**: Unified persistent store backed by 22 dedicated Mongoose collections, indexing, and strict schema validation.
- **AI/RAG Engine**: Grounded intelligence retrieval referencing verified classical Ayurvedic texts (*Charaka Samhita*, *Sushruta Samhita*, *Ashtanga Hridaya*, *Bhavaprakasha Nighantu*), accompanied by acute medical red-flag emergency detection.
- **E-Commerce Pharmacy Store**: Complete shopping cart, checkout, Cash on Delivery / UPI payment options, and itemized invoice generation.
- **Live Camera Botanical Scanner**: Computer vision leaf scanner with live video viewfinder, holographic crosshair reticle, morphological venation diagnostics, and energetic properties (*Rasa, Virya, Vipaka*).

---

## 🏛️ Monorepo Architecture
```
e-ayurvedic-ai-doctor/
├── apps/
│   ├── web/             # Next.js / Web SPA Portal (Desktop, Tablet, Mobile)
│   ├── mobile/          # Expo React Native Cross-Platform App (Android/iOS)
│   └── backend/         # Express.js REST API & WebRTC Signaling Server
├── packages/
│   ├── types/           # Shared TypeScript interfaces & models
│   ├── validation/      # Shared validation schemas
│   └── shared/          # Shared constants, emergency detector, Prakriti scoring
└── docs/                # Complete 10-document permanent engineering suite
```

---

## 🚀 Key Modules & Capabilities

1. **Conversational AI Doctor Assistant**:
   - Natural greeting handling ("hi", "hello", "namaste", "good morning") without repetitive boilerplate.
   - Grounded RAG knowledge retrieval with classical verse citations.
   - Real-time acute emergency red-flag triage: detects chest pain, angina, acute breathlessness, or stroke and immediately triggers a high-visibility alert with direct 108/112 dial links.

2. **Dynamic Multi-Tier Symptom Checker**:
   - Differentiates by severity tier (**Mild/Low**, **Moderate/Mid**, **Severe/High**) across Digestive, Joint/Musculoskeletal, Respiratory, Mind/Insomnia, and Skin categories.
   - Low: Kitchen remedies, herbal teas (CCF, ginger-honey), Pathya/Apathya diets, and 3-5 days self-monitoring.
   - Mid: Standardized classical formulations (*Avipattikar*, *Yograj Guggulu*, *Sitopaladi*) and scheduled doctor booking.
   - High: Urgent clinical alerts and priority doctor consultation.

3. **Distinguished Medical Faculty Roster (6 Verified Doctors)**:
   - Dr. Rajeshwar Sharma, BAMS, MD, PhD (HOD & Chief Consultant - Kayachikitsa)
   - Dr. Ananya Bhat Sen, BAMS, MS (Senior Panchakarma Specialist & Director)
   - Dr. Vikramaditya Joshi, BAMS, MD, DSc (Professor & Chair of Dravyaguna Vijnana)
   - Dr. Priyadarshini Iyer, BAMS, MS (Senior Consultant - Women's Health & Prasuti Tantra)
   - Dr. Arjun Dev, BAMS, MS (Associate Professor & Marma Chikitsa Specialist)
   - Dr. Meera Nambiar, BAMS, MD (Ayurvedic Dermatologist & Twak Roga Specialist)
   - All profiles include State AYUSH Board registration numbers, ratings (4.8–5.0), and active availability schedules.

4. **Ayurvedic Medicine E-Commerce Store**:
   - 14 Authentic classical formulations with real pricing, discount tags, pack sizes, and stock indicators.
   - Reactive Shopping Cart (`window.Cart`) with local storage persistence and floating navbar count badge.
   - Slide-over Cart Drawer with free shipping calculation (orders > ₹499) and 5% GST.
   - Checkout Modal supporting Cash on Delivery (COD), UPI (GPay/PhonePe), Net Banking, and Cards.
   - Itemized Order Confirmation receipt with unique Order ID (`#AYUR-XXXXXX`) and print invoice button.

5. **Live Camera Leaf & Botanical Scanner**:
   - Live video feed using `navigator.mediaDevices.getUserMedia` with holographic crosshair reticle and animated green laser scan line.
   - Frame capture snapshot and camera flipper (front/back).
   - 6 Instant Demonstration Presets (Tulsi, Neem, Giloy, Aloe Vera, Ashwagandha, Brahmi) for live presentation testing without physical garden leaves.
   - In-depth leaf morphology breakdown and classical Dravyaguna energetic properties.

6. **WebRTC Video Consultations**:
   - Real-time peer-to-peer secure audio/video tele-consultations between patient and doctor.
   - In-call consultation note builder and digital prescription issuer.

7. **Classical Research & Lifestyle Library**:
   - 6 In-depth research articles covering *Dinacharya*, *Ritucharya*, *Agni & Ama* gut health, *Viruddha Ahara* food synergy, *Sattvavajaya* psychotherapy, and *Panchakarma* detoxification.

---

## 📖 Permanent Documentation Suite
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

## 🛠️ Execution & Verification Commands

### 1. Run Automated Test Suites (100% Pass Rate)
```bash
# Run unit & validation tests
node apps/backend/tests/api.test.js

# Run REST API integration tests
node apps/backend/tests/integration.test.js
```

### 2. Start the Backend API & WebRTC Signaling Server
```bash
node apps/backend/dist/server.js
# Runs on http://localhost:5000 (auto-fallback to 5001 if port 5000 is occupied)
```

### 3. Start the Web Portal
```bash
node apps/web/server.js
# Runs on http://localhost:3000 (auto-fallback to 3001 if port 3000 is occupied)
```

### 4. Build & Transpile Backend
```bash
node apps/backend/scripts/build.js
```
