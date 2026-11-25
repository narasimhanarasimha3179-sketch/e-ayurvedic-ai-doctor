# DATABASE SCHEMA DOCUMENTATION: E-AYURVEDIC AI DOCTOR SYSTEM

## 1. Overview
The database layer uses MongoDB Atlas accessed through Mongoose ODM in TypeScript. It comprises 22 dedicated collections designed with strict type safety, validation, indexing for performant queries, and referential integrity.

---

## 2. Collections & Entity Schemas

### 1. `users`
- `_id`: ObjectId
- `email`: String (Unique, Indexed, Lowercase, Required)
- `passwordHash`: String (Bcrypt, Selected: false by default)
- `role`: Enum (`'patient'`, `'doctor'`, `'admin'`) (Indexed)
- `firstName`: String (Required)
- `lastName`: String (Required)
- `phoneNumber`: String
- `isEmailVerified`: Boolean (Default: false)
- `verificationToken`: String (Nullable)
- `resetPasswordToken`: String (Nullable)
- `resetPasswordExpires`: Date (Nullable)
- `refreshToken`: String (Nullable, Hashed)
- `isActive`: Boolean (Default: true)
- `preferredLanguage`: Enum (`'en'`, `'hi'`, `'kn'`) (Default: `'en'`)
- `createdAt`, `updatedAt`: Timestamps

### 2. `patientProfiles`
- `_id`: ObjectId
- `userId`: ObjectId (Ref: `'users'`, Unique, Indexed)
- `dateOfBirth`: Date
- `gender`: Enum (`'male'`, `'female'`, `'other'`)
- `bloodGroup`: String
- `address`: { street, city, state, postalCode, country }
- `emergencyContact`: { name, relationship, phoneNumber }
- `prakritiResult`: { primaryDosha, secondaryDosha, vataScore, pittaScore, kaphaScore, assessedAt }
- `createdAt`, `updatedAt`: Timestamps

### 3. `doctorProfiles`
- `_id`: ObjectId
- `userId`: ObjectId (Ref: `'users'`, Unique, Indexed)
- `medicalRegistrationNumber`: String (Unique, Indexed)
- `stateMedicalCouncil`: String
- `yearOfRegistration`: Number
- `qualifications`: [{ degree: String, institution: String, year: Number }]
- `specializations`: [String] (e.g., Kayachikitsa, Panchakarma, Dravyaguna)
- `experienceYears`: Number
- `bio`: String
- `consultationFee`: Number (INR)
- `languagesSpoken`: [String]
- `verificationStatus`: Enum (`'pending'`, `'approved'`, `'rejected'`, `'suspended'`) (Indexed)
- `averageRating`: Number (Default: 0)
- `totalRatings`: Number (Default: 0)
- `profileImageUrl`: String
- `createdAt`, `updatedAt`: Timestamps

### 4. `doctorVerifications`
- `_id`: ObjectId
- `doctorId`: ObjectId (Ref: `'doctorProfiles'`, Indexed)
- `documentType`: Enum (`'degree_certificate'`, `'registration_council_cert'`, `'id_proof'`, `'other'`)
- `documentUrl`: String
- `submittedAt`: Date
- `verifiedByAdminId`: ObjectId (Ref: `'users'`, Nullable)
- `verificationDate`: Date (Nullable)
- `status`: Enum (`'pending'`, `'approved'`, `'rejected'`)
- `adminNotes`: String

### 5. `doctorAvailability`
- `_id`: ObjectId
- `doctorId`: ObjectId (Ref: `'doctorProfiles'`, Indexed)
- `dayOfWeek`: Number (0 = Sunday, 1 = Monday, ... 6 = Saturday)
- `timeSlots`: [{ startTime: String, endTime: String, maxPatients: Number }]
- `isActive`: Boolean (Default: true)
- `exceptionalLeaves`: [Date]

### 6. `appointments`
- `_id`: ObjectId
- `patientId`: ObjectId (Ref: `'users'`, Indexed)
- `doctorId`: ObjectId (Ref: `'doctorProfiles'`, Indexed)
- `appointmentDate`: Date (Indexed)
- `timeSlot`: { startTime: String, endTime: String }
- `status`: Enum (`'pending'`, `'confirmed'`, `'rejected'`, `'cancelled'`, `'completed'`, `'rescheduled'`) (Indexed)
- `reasonForVisit`: String
- `consultationType`: Enum (`'video'`, `'in_person'`) (Default: `'video'`)
- `feeAmount`: Number
- `paymentStatus`: Enum (`'unpaid'`, `'paid'`, `'refunded'`, `'exempt'`)
- `cancellationReason`: String (Nullable)
- `createdAt`, `updatedAt`: Timestamps

### 7. `consultations`
- `_id`: ObjectId
- `appointmentId`: ObjectId (Ref: `'appointments'`, Unique, Indexed)
- `patientId`: ObjectId (Ref: `'users'`, Indexed)
- `doctorId`: ObjectId (Ref: `'doctorProfiles'`, Indexed)
- `symptomsReported`: [String]
- `clinicalDiagnosis`: String
- `ayurvedicNidana`: { doshaInvolvement: [String], dushya: String, agniStatus: String }
- `treatmentPlan`: String
- `ayurvedicPrescriptions`: [{
    medicineName: String,
    dosage: String,
    formulation: String,
    timing: String,
    anupana: String,
    durationDays: Number,
    instructions: String
  }]
- `dietaryAdvice`: [String]
- `lifestyleAdvice`: [String]
- `followUpDate`: Date
- `completedAt`: Date

### 8. `videoSessions`
- `_id`: ObjectId
- `appointmentId`: ObjectId (Ref: `'appointments'`, Unique, Indexed)
- `roomId`: String (Unique, Indexed)
- `doctorJoined`: Boolean (Default: false)
- `patientJoined`: Boolean (Default: false)
- `startedAt`: Date (Nullable)
- `endedAt`: Date (Nullable)
- `durationSeconds`: Number
- `status`: Enum (`'waiting'`, `'in_progress'`, `'ended'`, `'failed'`)

### 9. `medicalRecords`
- `_id`: ObjectId
- `patientId`: ObjectId (Ref: `'users'`, Indexed)
- `recordType`: Enum (`'prescription'`, `'lab_report'`, `'imaging'`, `'discharge_summary'`, `'other'`)
- `title`: String
- `fileUrl`: String
- `fileMimeType`: String
- `fileSizeBytes`: Number
- `uploadedBy`: ObjectId (Ref: `'users'`)
- `isPrivateToPatient`: Boolean (Default: false)
- `notes`: String
- `recordDate`: Date

### 10. `chatSessions`
- `_id`: ObjectId
- `userId`: ObjectId (Ref: `'users'`, Indexed, Nullable for guest explore)
- `title`: String
- `language`: Enum (`'en'`, `'hi'`, `'kn'`)
- `category`: Enum (`'general'`, `'prakriti'`, `'symptoms'`, `'herbs'`, `'diet'`)
- `createdAt`, `updatedAt`: Timestamps

### 11. `chatMessages`
- `_id`: ObjectId
- `sessionId`: ObjectId (Ref: `'chatSessions'`, Indexed)
- `sender`: Enum (`'user'`, `'assistant'`, `'system'`)
- `content`: String
- `citations`: [{ documentId: ObjectId, sourceTitle: String, excerpt: String }]
- `isRedFlagEscalation`: Boolean (Default: false)
- `createdAt`: Date

### 12. `prakritiAssessments`
- `_id`: ObjectId
- `userId`: ObjectId (Ref: `'users'`, Indexed)
- `answers`: [{ questionId: String, selectedOption: String, doshaImpact: String }]
- `vataScore`: Number
- `pittaScore`: Number
- `kaphaScore`: Number
- `primaryDosha`: Enum (`'Vata'`, `'Pitta'`, `'Kapha'`, `'Vata-Pitta'`, `'Pitta-Kapha'`, `'Vata-Kapha'`, `'Tridoshic'`)
- `secondaryDosha`: String
- `dietaryGuidance`: [String]
- `lifestyleGuidance`: [String]
- `assessedAt`: Date

### 13. `symptomAssessments`
- `_id`: ObjectId
- `userId`: ObjectId (Ref: `'users'`, Indexed)
- `symptoms`: [{ symptomName: String, severity: String, duration: String }]
- `associatedFactors`: [String]
- `possibleDoshaImbalance`: [String]
- `educationalSummary`: String
- `isEmergency`: Boolean (Default: false)
- `emergencyEscalationMessage`: String
- `recommendedAction`: String
- `createdAt`: Date

### 14. `medicines`
- `_id`: ObjectId
- `name`: String (Indexed)
- `sanskritName`: String
- `commonName`: String
- `formulationType`: Enum (`'Churna'`, `'Vati'`, `'Asava/Arishta'`, `'Taila'`, `'Ghrita'`, `'Kashaya'`, `'Avaleha'`, `'Bhasma'`)
- `keyIngredients`: [String]
- `classicalIndications`: [String]
- `traditionalUses`: String
- `safetyPrecautions`: [String]
- `contraindications`: [String]
- `knownInteractions`: [String]
- `classicalReferenceSource`: String
- `standardDosageNotes`: String

### 15. `medicinalPlants`
- `_id`: ObjectId
- `botanicalName`: String (Unique, Indexed)
- `sanskritName`: String (Indexed)
- `commonNames`: [String]
- `ayurvedicProperties`: {
    rasa: [String],
    guna: [String],
    virya: String,
    vipaka: String,
    prabhava: String,
    doshaAction: String
  }
- `therapeuticUses`: [String]
- `partsUsed`: [String]
- `morphologyDescription`: String
- `safetyWarnings`: [String]
- `referenceImageUrls`: [String]

### 16. `knowledgeDocuments`
- `_id`: ObjectId
- `title`: String
- `classicalTextSource`: Enum (`'Charaka Samhita'`, `'Sushruta Samhita'`, `'Ashtanga Hridaya'`, `'Bhavaprakasha'`, `'Sarangadhara Samhita'`, `'Modern Clinical Research'`)
- `author`: String
- `language`: String
- `category`: Enum (`'doshas'`, `'herbs'`, `'pathology'`, `'therapeutics'`, `'dietetics'`)
- `totalChunks`: Number

### 17. `knowledgeChunks`
- `_id`: ObjectId
- `documentId`: ObjectId (Ref: `'knowledgeDocuments'`, Indexed)
- `chunkText`: String
- `chunkIndex`: Number
- `embedding`: [Number] (Vector length 768 / 1536)
- `keywords`: [String]
- `metadata`: { section: String, chapter: String, verses: String }

### 18. `notifications`
- `_id`: ObjectId
- `recipientUserId`: ObjectId (Ref: `'users'`, Indexed)
- `title`: String
- `message`: String
- `type`: Enum (`'appointment'`, `'verification'`, `'reminder'`, `'system'`, `'alert'`)
- `data`: Object
- `isRead`: Boolean (Default: false)
- `createdAt`: Date

### 19. `articles`
- `_id`: ObjectId
- `title`: String
- `slug`: String (Unique, Indexed)
- `content`: String
- `excerpt`: String
- `authorId`: ObjectId (Ref: `'users'`)
- `category`: Enum (`'dinacharya'`, `'ritucharya'`, `'prakriti'`, `'herbal_remedies'`, `'yoga_pranayama'`)
- `tags`: [String]
- `coverImageUrl`: String
- `isPublished`: Boolean (Default: true)
- `language`: Enum (`'en'`, `'hi'`, `'kn'`)
- `publishedAt`: Date

### 20. `payments`
- `_id`: ObjectId
- `appointmentId`: ObjectId (Ref: `'appointments'`, Indexed)
- `patientId`: ObjectId (Ref: `'users'`, Indexed)
- `amount`: Number (INR)
- `currency`: String (Default: `'INR'`)
- `razorpayOrderId`: String (Indexed)
- `razorpayPaymentId`: String (Nullable, Indexed)
- `razorpaySignature`: String (Nullable)
- `status`: Enum (`'created'`, `'authorized'`, `'captured'`, `'failed'`, `'refunded'`)
- `createdAt`, `updatedAt`: Timestamps

### 21. `feedback`
- `_id`: ObjectId
- `patientId`: ObjectId (Ref: `'users'`, Indexed)
- `doctorId`: ObjectId (Ref: `'doctorProfiles'`, Indexed, Nullable)
- `appointmentId`: ObjectId (Ref: `'appointments'`, Nullable)
- `rating`: Number (1 to 5)
- `review`: String
- `createdAt`: Date

### 22. `complaints`
- `_id`: ObjectId
- `complainantUserId`: ObjectId (Ref: `'users'`, Indexed)
- `targetUserId`: ObjectId (Ref: `'users'`, Nullable)
- `category`: Enum (`'doctor_conduct'`, `'platform_issue'`, `'billing'`, `'privacy'`, `'other'`)
- `subject`: String
- `description`: String
- `status`: Enum (`'open'`, `'in_review'`, `'resolved'`, `'dismissed'`)
- `resolutionNotes`: String
- `resolvedByAdminId`: ObjectId (Ref: `'users'`, Nullable)
- `createdAt`, `updatedAt`: Timestamps

### 23. `auditLogs`
- `_id`: ObjectId
- `actorUserId`: ObjectId (Ref: `'users'`, Indexed, Nullable)
- `actorRole`: String
- `action`: String (e.g., `'LOGIN'`, `'VIEW_EHR'`, `'APPROVE_DOCTOR'`, `'BOOK_APPOINTMENT'`)
- `resourceType`: String
- `resourceId`: String
- `ipAddress`: String
- `userAgent`: String
- `details`: Object
- `timestamp`: Date (Indexed)
