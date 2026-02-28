# AI Clinic Management + Smart Diagnosis SaaS

A production-ready MERN stack application for clinic management featuring role-based dashboards, appointment scheduling, digital prescriptions with PDF generation, and Gemini AI-powered symptom analysis.

## Features

- **Multi-Role RBAC**: Admin, Doctor, Receptionist, and Patient roles.
- **SaaS Subscription**: Free and Pro plans with middleware-enforced feature gating.
- **Smart AI Diagnosis**: Pro-tier symptom analysis using Google Gemini 1.5 Flash.
- **Digital Prescriptions**: Generate and download professional medical PDFs.
- **Clinical Analytics**: Data-driven insights using Recharts.
- **Responsive UI**: Clean medical theme built with React and Tailwind CSS.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Recharts, Lucide React.
- **Backend**: Node.js, Express, Mongoose (MongoDB).
- **AI**: Google Generative AI (Gemini).
- **PDF**: PDFKit.
- **Auth**: JWT, Bcrypt.

## Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account
- Google AI Studio API Key (Gemini)
- Cloudinary account

### Installation

1. **Clone the repository**
2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   # Create .env file with your credentials (see .env.example)
   npm start
   ```
3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## API Documentation

### Auth
- `POST /api/auth/register`: Register new user.
- `POST /api/auth/login`: Authenticate and get token.

### Patients
- `GET /api/patients`: List all patients.
- `POST /api/patients`: Create patient dossier.
- `GET /api/patients/:id/timeline`: View medical history timeline.

### Appointments
- `POST /api/appointments`: Book a clinical visit.
- `PUT /api/appointments/:id/status`: Update status (confirmed/completed).

### AI (Pro Only)
- `POST /api/ai/symptom-check`: Gemini-powered diagnostic analysis.

### Prescriptions
- `POST /api/prescriptions`: Issue new digital Rx (Doctor only).
- `GET /api/prescriptions/:id/download`: Generate PDF document.

## License
MIT
