# REST API SPECIFICATION: E-AYURVEDIC AI DOCTOR SYSTEM

## Base URL
`/api/v1`

## Common Headers
- `Content-Type: application/json`
- `Authorization: Bearer <access_token>`

---

## 1. Authentication & User Management (`/auth`)
- `POST /auth/register/patient`: Register a new patient account
- `POST /auth/register/doctor`: Register a new Ayurvedic doctor account (marks status as `pending`)
- `POST /auth/login`: Authenticate and issue JWT access & refresh tokens
- `POST /auth/refresh`: Refresh access token via valid refresh token
- `POST /auth/logout`: Invalidate session and clear refresh token
- `POST /auth/verify-email`: Confirm user email using verification token
- `POST /auth/forgot-password`: Send password reset email
- `POST /auth/reset-password`: Set new password with reset token
- `GET /auth/me`: Get current authenticated user details
- `PUT /auth/change-password`: Update password
- `DELETE /auth/deactivate`: Deactivate user account

## 2. Patient Profiles & Health Records (`/patient`)
- `GET /patient/profile`: Retrieve patient profile details
- `PUT /patient/profile`: Update personal health info & emergency contacts
- `GET /patient/records`: List medical health records
- `POST /patient/records`: Upload health record (Prescription/Lab report)
- `GET /patient/records/:id`: View specific health record
- `DELETE /patient/records/:id`: Delete medical document

## 3. Doctor Management & Directory (`/doctors`)
- `GET /doctors`: Public search & filter verified doctors (specialization, experience, rating, availability)
- `GET /doctors/:id`: Retrieve detailed doctor profile & qualifications
- `GET /doctors/profile/me`: Doctor's self profile
- `PUT /doctors/profile/me`: Update doctor bio, consultation fee & languages
- `POST /doctors/qualifications/upload`: Upload verification degrees/certificates
- `GET /doctors/availability/me`: Get doctor weekly availability slots
- `PUT /doctors/availability/me`: Update available hours and slot duration

## 4. Appointments & Consultations (`/appointments`)
- `POST /appointments/book`: Book appointment slot with a verified doctor
- `GET /appointments/patient`: List patient's appointments (upcoming/past)
- `GET /appointments/doctor`: List doctor's appointments
- `PUT /appointments/:id/accept`: Doctor accepts pending appointment
- `PUT /appointments/:id/reject`: Doctor declines appointment with reason
- `PUT /appointments/:id/cancel`: Patient or doctor cancels appointment
- `PUT /appointments/:id/reschedule`: Reschedule appointment to a new slot
- `POST /appointments/:id/consultation`: Submit clinical notes, Nidana, and Ayurvedic prescription

## 5. WebRTC Video Consultation (`/video`)
- `GET /video/session/:appointmentId`: Fetch room credentials & tokens
- `POST /video/session/:appointmentId/join`: Register participant joined event
- `POST /video/session/:appointmentId/end`: End video session and record duration

## 6. AI Ayurvedic Assistant & RAG (`/ai`)
- `POST /ai/chat`: Send conversational prompt to AI assistant with RAG context
- `GET /ai/history`: Fetch user's conversation threads
- `GET /ai/history/:sessionId`: Fetch messages for a specific session
- `DELETE /ai/history/:sessionId`: Clear conversation history
- `POST /ai/symptom-check`: Process symptoms, detect red flags, return educational dosha guidance
- `POST /ai/plant-identify`: Upload plant photo for AI botanical identification and traditional uses

## 7. Prakriti Assessment (`/prakriti`)
- `GET /prakriti/questions`: Fetch structured Ayurvedic constitution questionnaire
- `POST /prakriti/calculate`: Submit answers, calculate Vata/Pitta/Kapha score, return primary dosha & lifestyle tips
- `GET /prakriti/history`: Retrieve past assessments

## 8. Ayurvedic Medicine & Plant Catalog (`/medicines`, `/plants`)
- `GET /medicines`: Search medicines by name, dosha, or indication
- `GET /medicines/:id`: Retrieve detailed medicine monograph and precautions
- `GET /plants`: Search medicinal plants catalog
- `GET /plants/:id`: Retrieve plant botanical description, rasa, virya, vipaka

## 9. Articles & Lifestyle Education (`/articles`)
- `GET /articles`: List published articles (Dinacharya, Ritucharya, Diet)
- `GET /articles/:slug`: View article content
- `GET /lifestyle/dinacharya`: Daily routine recommendations
- `GET /lifestyle/ritucharya`: Seasonal routine recommendations

## 10. Notifications & Payments (`/notifications`, `/payments`)
- `GET /notifications`: Retrieve user notifications
- `PUT /notifications/:id/read`: Mark notification as read
- `PUT /notifications/read-all`: Mark all as read
- `POST /payments/order`: Create Razorpay payment order for appointment
- `POST /payments/verify`: Verify payment signature and confirm appointment

## 11. Feedback & Complaints (`/feedback`, `/complaints`)
- `POST /feedback`: Submit doctor review & rating
- `POST /complaints`: File complaint
- `GET /complaints/my`: View submitted complaints status

## 12. Administration (`/admin`)
- `GET /admin/dashboard`: Metrics (total patients, doctors, pending verifications, appointments)
- `GET /admin/doctors/pending`: List doctors awaiting credential approval
- `PUT /admin/doctors/:id/verify`: Approve or reject doctor credentials
- `GET /admin/users`: Search, paginate, and filter all platform users
- `PUT /admin/users/:id/status`: Suspend or activate user account
- `GET /admin/audit-logs`: Query security audit logs
- `GET /admin/ai-metrics`: AI query volume, safety flags, and latency stats
