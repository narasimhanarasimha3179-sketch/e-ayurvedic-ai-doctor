# DEPLOYMENT AND DELIVERY GUIDE
## E-AYURVEDIC AI DOCTOR SYSTEM

### 1. Deployment Overview
The system is built as a cloud-ready multi-platform solution:
- **Backend API Server**: Node.js / Express deployed on Render, Railway, or AWS ECS via Docker.
- **Web Application**: Next.js deployed on Vercel or Netlify.
- **Database**: MongoDB Atlas Managed Cluster (M0 Free Tier or M10 Production).
- **Mobile Application**: Expo Application Services (EAS Build) producing Android APK/AAB and iOS IPA.

---

### 2. Environment Variables Specification

#### Backend (`apps/backend/.env`)
```ini
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/e_ayurvedic_db?retryWrites=true&w=majority
JWT_SECRET=super_secret_jwt_access_key_change_in_production
JWT_REFRESH_SECRET=super_secret_jwt_refresh_key_change_in_production
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Admin Seed Credentials
ADMIN_EMAIL=admin@e-ayurveda.health
ADMIN_PASSWORD=AdminStrongSecurePassword2026!
ADMIN_FIRSTNAME=System
ADMIN_LASTNAME=Administrator

# AI / LLM Configuration
GEMINI_API_KEY=your_gemini_api_key_here
AI_MODEL_NAME=gemini-1.5-flash

# Cloudinary Storage (Optional, falls back to secure local storage)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Payment Gateway (Optional, falls back to unconfigured state)
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

# Email SMTP (Optional, falls back to console logger in development)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
```

#### Frontend Web (`apps/web/.env.local`)
```ini
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

#### Mobile App (`apps/mobile/.env`)
```ini
EXPO_PUBLIC_API_URL=http://10.0.2.2:5000/api/v1
```

---

### 3. Step-by-Step Deployment Instructions

#### Backend Deployment (Render / Railway)
1. Push repository to GitHub.
2. Link repository to Render / Railway.
3. Set build command: `npm install && npm run build --workspace=@e-ayurveda/backend`
4. Set start command: `npm run start --workspace=@e-ayurveda/backend`
5. Configure environment variables in dashboard.

#### Web Deployment (Vercel)
1. Import GitHub repository into Vercel.
2. Root directory: `apps/web`.
3. Set environment variable `NEXT_PUBLIC_API_URL` to the deployed backend URL.
4. Deploy.

#### Mobile Deployment (EAS Build)
1. Run `npx eas-cli login`.
2. Configure `eas.json` with build profiles (development, preview, production).
3. Run `eas build --platform android --profile preview` to generate standalone APK.
4. Run `eas build --platform ios --profile preview` for iOS test builds.
