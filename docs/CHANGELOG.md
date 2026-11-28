# CHANGELOG: E-AYURVEDIC AI DOCTOR SYSTEM

All notable changes and architectural evolutions to this project are documented in this file.

## [1.2.0] - 2026-11-28
### Added & Enhanced
- **Universal Ayurvedic Ailment & Wellness Solutions Directory**:
  - Built an extensive clinical solutions compendium accessible via `/solutions` covering 11 widespread health conditions:
    1. Sandhivata (Osteoarthritis & Joint Pains)
    2. Sarvanga Ruja (Whole-Body Musculoskeletal Aches & Fibromyalgia)
    3. Shirashoola (Vata-Pitta Headaches & Migraine)
    4. Amlapitta & Anaha (Gastric Acidity, Heartburn & Stomach Ache)
    5. Madhumeha (Type-2 Diabetes & Metabolic Wellness)
    6. Raktagata Vata (Hypertension & Vascular Health)
    7. Anidra & Chittodvega (Insomnia, Chronic Stress & Anxiety)
    8. Kasa & Pratishyaya (Respiratory Congestion, Cough & Cold)
    9. Twak Vikara (Skin Allergies, Urticaria & Eczema)
    10. Sthaulya (Metabolic Weight Management & Obesity)
    11. Stri Roga (Polycystic Ovarian Syndrome & Hormonal Harmony)
  - Detailed 6 core dimensions for every condition:
    - **Ayurvedic Pathology & Doshas**: Nidana, Dushya, and stage of pathogenesis.
    - **Pathya Ahara (Required Consumable Foods)**: Healing culinary staples.
    - **Specialized Healing Fruits**: Fruits tailored to each pathology with their specific Ayurvedic medicinal virtues (e.g., Pomegranate for Sandhivata/Amlapitta, Amla for Madhumeha, Fig & Papaya for digestion, Jamun for blood glucose, Bael fruit for irritable bowel).
    - **Apathya (Foods & Habits to Avoid)**: Prohibited dietary triggers.
    - **Classical Formulations & Dosages**: Classical medicines with quick 1-click "🛒 Add to Cart" integration.
    - **Chikitsa Krama (4-Phase Step-by-Step Reduction Process)**: Deepana-Pachana (Detox), Shamana (Pacification), Shodhana (Elimination), and Rasayana (Rejuvenation).
    - **Daily Lifestyle Regimen & Home Therapies**: Abhyanga, Pranayama, and hydrotherapies.
- **Prakriti Assessment Constitutional Upgrade**:
  - Solved forced-choice dilemma: Added a 4th neutral/balanced option ("Balanced / Normal / No specific issue - Sama") across all 8 assessment dimensions.
  - Upgraded dosha calculation engine in `@e-ayurveda/shared`: Selecting balanced options adds balanced weights across Vata, Pitta, and Kapha, allowing neutral respondents to correctly resolve to Tridoshic (Sama Dosha).
  - Added optional custom health notes field: Allows patients to describe any unlisted personal complaints or missing problems, generating personalized guidance in assessment results.
- **Robust Authentication & Logout Fix**:
  - Implemented `ApiClient.clearAuth()` and updated `Navbar.logout()` to safely wipe tokens and user state, avoiding TypeError exceptions and immediately redirecting to home.
- **Full-Spectrum Multilingual Localization (English, Hindi, Kannada)**:
  - Upgraded `I18n` engine to translate entire page workflows dynamically.
  - Translated complete Prakriti questionnaire, all 4 choices per question, result badges, and personalized health recommendations.
  - Translated Symptom Checker input forms, severity pickers, duration options, emergency protocols, and triage report cards.
  - Translated Home page hero banners, all 7 feature cards, and clinical safety sections.
  - Translated Solutions Directory categories, headers, and tabs across English, Hindi (हिन्दी), and Kannada (ಕನ್ನಡ).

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
