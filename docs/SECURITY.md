# SECURITY, PRIVACY & COMPLIANCE SPECIFICATION
## E-AYURVEDIC AI DOCTOR SYSTEM

### 1. Regulatory & Telemedicine Compliance
The platform complies with key healthcare regulatory standards:
1. **India's Digital Personal Data Protection (DPDP) Act, 2023**:
   - Strict purpose specification and verifiable consent before collecting patient health information.
   - Right to access, correct, and erase health records ("deactivate account" and "delete records" endpoints).
   - Data minimization: only necessary health metrics are stored.
2. **Telemedicine Practice Guidelines (Board of Governors in supersession of MCI & Ministry of AYUSH)**:
   - Mandatory verification of Registered Medical Practitioner (RMP) credentials before consultation privileges are granted.
   - Patient consent implicit or explicit at consultation initiation.
   - Prescription guidelines: mandatory clinical notes, patient identification, and formal prescription format.
   - Clear AI boundary: AI is an educational assistant, never a substitute for an authorized practitioner.

---

### 2. Authentication & Authorization Security
- **Bcrypt Password Hashing**: Salt rounds: 12. Plaintext passwords never logged or returned in responses.
- **Dual Token JWT Architecture**:
  - `access_token`: Short-lived (15 minutes), containing `{ userId, role }`.
  - `refresh_token`: Stored securely with 7-day expiration and database hash invalidation on logout.
- **Role-Based Access Control (RBAC)**:
  - Route middleware explicitly verifies roles (`requireRole('patient')`, `requireRole('doctor')`, `requireRole('admin')`).
  - No self-registration for administrators. Admin role is provisioned via seed or secure environment credentials.
- **Doctor Verification Gate**:
  - Doctors registered with `status: 'pending'` cannot accept appointments or conduct consultations until an Administrator verifies their degree and state medical council number.

---

### 3. API & Infrastructure Hardening
- **Helmet.js**: Sets standard HTTP headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Strict-Transport-Security`).
- **CORS Configuration**: Restricts API calls to approved origins (`localhost:3000`, `localhost:8081`, and production web domain).
- **Express Rate Limiting**:
  - Global API limiter: 100 requests per 15 minutes per IP.
  - Auth endpoints limiter: 10 requests per 15 minutes per IP to block brute-force attempts.
  - AI endpoints limiter: 20 queries per minute per user.
- **Input Validation & Sanitization**:
  - Strict Zod schemas validate all request bodies, query params, and route parameters.
  - Mongo injection prevention via Mongoose type checking.
- **File Upload Security**:
  - Allowed file types strictly checked by MIME and extension (PDF, PNG, JPG, JPEG).
  - Maximum file size: 5MB for health reports, 10MB for plant images.
- **Audit Logging**:
  - All sensitive actions (EHR access, doctor credential approval, account suspension) are recorded in `auditLogs` with IP, timestamp, actor, and resource ID.
