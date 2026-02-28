# Quickstart: AI Clinic Management SaaS

## Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account (for images/PDFs)
- Gemini API Key (Google AI Studio)

## Setup Steps
1. **Environment Config**:
   Create a `.env` file in the `backend/` directory with:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GEMINI_API_KEY=your_google_ai_key
   CLOUDINARY_CLOUD_NAME=name
   CLOUDINARY_API_KEY=key
   CLOUDINARY_API_SECRET=secret
   ```

2. **Backend Installation**:
   ```bash
   cd backend
   npm install
   npm start
   ```

3. **Frontend Installation**:
   ```bash
   cd frontend
   npm install
   npm start
   ```

## Key Test Scenarios
- Register an 'Admin' and a 'Doctor' user.
- Create a 'Pro' doctor and use the AI symptom check.
- Book an appointment as a 'Receptionist'.
- Generate a PDF prescription as a 'Doctor'.
- View the 'Admin' analytics dashboard.
