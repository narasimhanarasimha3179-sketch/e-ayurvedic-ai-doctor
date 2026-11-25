# TESTING AND QUALITY ASSURANCE STRATEGY
## E-AYURVEDIC AI DOCTOR SYSTEM

### 1. Test Architecture & Pyramids
The project incorporates a rigorous test strategy encompassing unit, integration, validation, and end-to-end verification.

```
       /\
      /  \       E2E Tests (Workflow Verification)
     /----\      - Patient registration to appointment booking
    /      \     - Doctor verification to consultation note
   /--------\    Integration Tests (Supertest + API)
  /          \   - Auth endpoints, Protected routes, RBAC barriers
 /------------\  Unit Tests (Jest / TypeScript)
/              \ - Zod validation schemas, Prakriti scoring engine,
-----------------  Symptom red-flag detectors, Dosha calculator
```

---

### 2. Unit Testing Scope
- **Prakriti Scoring Engine**: Validates that question responses compute correct Vata, Pitta, and Kapha distributions and identify dual/tri-dosha types accurately.
- **Symptom Triage Engine**: Ensures critical emergency symptoms (e.g. chest pain, shortness of breath, acute hemorrhage) trigger immediate red-flag warnings without false negatives.
- **Validation Schemas (Zod)**: Tests valid and invalid payloads for registration, appointment booking, and consultation notes.
- **Token & Auth Helpers**: Verifies JWT creation, expiration, signature verification, and bcrypt hashing.

---

### 3. Integration Testing Scope
- **Auth Routes (`/api/v1/auth`)**:
  - Valid user registration & duplicate email rejection.
  - Doctor registration initializes verification status as `pending`.
  - Admin login & role enforcement.
  - Password hashing and login verification.
  - Access token and refresh token rotation.
- **Appointments Workflow**:
  - Doctor availability querying.
  - Appointment creation and double-booking conflict prevention.
  - Doctor accept/reject workflow.
- **Health Records Protection**:
  - Verifies that patients can only view their own records unless authorized doctor access is active.

---

### 4. Running the Tests
```bash
# In backend package
npm test

# Run tests with coverage
npm run test:coverage
```
