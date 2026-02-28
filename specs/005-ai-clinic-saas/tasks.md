# Tasks: AI Clinic Management SaaS

**Input**: Design documents from `/specs/005-ai-clinic-saas/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/, research.md, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure for `backend/` and `frontend/` per implementation plan
- [x] T002 [P] Initialize Node.js project in `backend/` with dependencies (express, mongoose, dotenv, cors, jsonwebtoken, bcryptjs, pdfkit, @google/generative-ai, cloudinary)
- [x] T003 [P] Initialize React project in `frontend/` with dependencies (axios, react-router-dom, recharts, lucide-react, tailwindcss)
- [x] T004 [P] Configure `.env` in `backend/` and `frontend/` with variables from quickstart.md
- [x] T005 [P] Setup centralized error handling in `backend/src/middleware/errorMiddleware.js`
- [x] T006 [P] Configure MongoDB connection in `backend/src/config/db.js`
- [x] T007 [P] Configure Cloudinary in `backend/src/config/cloudinary.js`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T008 [P] Implement `User` model in `backend/src/models/User.js`
- [x] T009 [P] Implement JWT authentication middleware in `backend/src/middleware/authMiddleware.js`
- [x] T010 [P] Implement RBAC middleware in `backend/src/middleware/roleMiddleware.js`
- [x] T011 [P] Implement SaaS subscription middleware in `backend/src/middleware/planMiddleware.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Core Authentication and Role Access (Priority: P1) 🎯 MVP

**Goal**: Secure registration and login with role-based dashboard redirection.

**Independent Test**: Register a user, login, and verify redirection to the correct role dashboard and access token presence.

- [x] T012 [P] [US1] Implement registration logic in `backend/src/controllers/authController.js`
- [x] T013 [P] [US1] Implement login logic in `backend/src/controllers/authController.js`
- [x] T014 [P] [US1] Create auth routes in `backend/src/routes/authRoutes.js`
- [x] T015 [US1] Implement AuthContext and AuthProvider in `frontend/src/context/AuthContext.js`
- [x] T016 [P] [US1] Create Login and Register pages in `frontend/src/pages/`
- [x] T017 [US1] Implement Protected Route component in `frontend/src/components/ProtectedRoute.js`
- [x] T018 [US1] Setup main routing in `frontend/src/App.js` with role-based redirects

**Checkpoint**: User Story 1 complete - basic auth and role access functional.

---

## Phase 4: User Story 2 - Patient Management and Medical Timeline (Priority: P1)

**Goal**: Create and manage patient profiles and view their medical history timeline.

**Independent Test**: Create a patient and verify they appear in the list and their timeline (initially empty) is accessible.

- [x] T019 [P] [US2] Implement `Patient` model in `backend/src/models/Patient.js`
- [x] T020 [P] [US2] Implement patient CRUD controllers in `backend/src/controllers/patientController.js`
- [x] T021 [US2] Implement medical timeline aggregation logic in `backend/src/controllers/patientController.js`
- [x] T022 [P] [US2] Create patient routes in `backend/src/routes/patientRoutes.js`
- [x] T023 [P] [US2] Create Patient List and Patient Detail pages in `frontend/src/pages/`
- [x] T024 [US2] Implement Medical Timeline component in `frontend/src/components/MedicalTimeline.js`
- [x] T025 [US2] Create Patient Service in `frontend/src/services/patientService.js` for API calls

**Checkpoint**: User Story 2 complete - patient management and history tracking functional.

---

## Phase 5: User Story 3 - Appointment Scheduling (Priority: P2)

**Goal**: Book and manage appointments with status tracking.

**Independent Test**: Book an appointment for a patient and verify it appears in the doctor's and patient's lists with 'pending' status.

- [x] T026 [P] [US3] Implement `Appointment` model in `backend/src/models/Appointment.js`
- [x] T027 [P] [US3] Implement appointment booking and status update controllers in `backend/src/controllers/appointmentController.js`
- [x] T028 [P] [US3] Create appointment routes in `backend/src/routes/appointmentRoutes.js`
- [x] T029 [P] [US3] Create Appointment Booking form in `frontend/src/components/AppointmentForm.jsx`
- [x] T030 [P] [US3] Create Appointment Management pages for Receptionist and Doctor in `frontend/src/pages/`
- [x] T031 [US3] Create Appointment Service in `frontend/src/services/appointmentService.js`

**Checkpoint**: User Story 3 complete - appointment system functional.

---

## Phase 6: User Story 4 - Smart AI Diagnosis (Priority: P2 - Pro Feature)

**Goal**: AI-powered symptom analysis for Pro users with storage in DiagnosisLogs.

**Independent Test**: Submit symptoms as a Pro Doctor and verify structured AI response and storage in patient timeline.

- [x] T032 [P] [US4] Implement `DiagnosisLog` model in `backend/src/models/DiagnosisLog.js`
- [x] T033 [P] [US4] Implement Gemini AI utility in `backend/src/utils/geminiAI.js`
- [x] T034 [US4] Implement AI symptom check controller in `backend/src/controllers/aiController.js` (enforce Pro plan)
- [x] T035 [P] [US4] Create AI routes in `backend/src/routes/aiRoutes.js`
- [x] T036 [P] [US4] Create AI Diagnosis tool component in `frontend/src/components/AIDiagnosisTool.jsx`
- [x] T037 [US4] Integrate AI Diagnosis tool into Patient Detail page in `frontend/src/pages/PatientDetailPage.jsx`

**Checkpoint**: User Story 4 complete - AI features enabled for Pro users.

---

## Phase 7: User Story 5 - Prescription Management and PDF Generation (Priority: P2)

**Goal**: Issue digital prescriptions and generate downloadable PDFs.

**Independent Test**: Create a prescription and download the generated PDF; verify contents match.

- [x] T038 [P] [US5] Implement `Prescription` model in `backend/src/models/Prescription.js`
- [x] T039 [P] [US5] Implement PDF generation utility using `pdfkit` in `backend/src/utils/pdfGenerator.js`
- [x] T040 [US5] Implement prescription CRUD and PDF download controllers in `backend/src/controllers/prescriptionController.js`
- [x] T041 [P] [US5] Create prescription routes in `backend/src/routes/prescriptionRoutes.js`
- [x] T042 [P] [US5] Create Prescription Form component in `frontend/src/components/PrescriptionForm.jsx`
- [x] T043 [US5] Implement Prescription List and PDF Download button in `frontend/src/pages/PatientDetailPage.jsx`

**Checkpoint**: User Story 5 complete - digital prescriptions and PDF exports functional.

---

## Phase 8: User Story 6 - Clinical Analytics (Priority: P3)

**Goal**: Role-specific dashboards with data visualizations.

**Independent Test**: Access Admin dashboard and verify patient/doctor counts and revenue charts are displayed.

- [x] T044 [P] [US6] Implement analytics aggregation controllers for Admin in `backend/src/controllers/analyticsController.js`
- [x] T045 [P] [US6] Implement analytics aggregation controllers for Doctor in `backend/src/controllers/analyticsController.js`
- [x] T046 [P] [US6] Create analytics routes in `backend/src/routes/analyticsRoutes.js`
- [x] T047 [P] [US6] Create Admin Dashboard page in `frontend/src/pages/AdminDashboard.jsx` using Recharts
- [x] T048 [P] [US6] Create Doctor Dashboard page in `frontend/src/pages/DoctorDashboard.jsx` using Recharts
- [x] T049 [P] [US6] Create Receptionist and Patient Dashboards in `frontend/src/pages/`

**Checkpoint**: User Story 6 complete - clinical analytics and role-based dashboards functional.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: UI/UX improvements, testing, and deployment.

- [x] T050 [P] Implement responsive sidebar and navigation in `frontend/src/components/Navbar.jsx`
- [x] T051 [P] Add loading states and toast notifications in `frontend/src/`
- [x] T052 Run E2E verification of all user journeys
- [x] T053 [P] Document API endpoints and setup instructions in `README.md`
- [x] T054 [P] Prepare production builds and deploy to Vercel (frontend) and Render (backend)

---

## Dependencies & Execution Order

1. **Setup (Phase 1)** must be completed first.
2. **Foundational (Phase 2)** must be completed before any US work.
3. **User Story 1 & 2 (P1)** are high priority and can be worked on in parallel once Phase 2 is done.
4. **User Story 3, 4, 5 (P2)** follow once P1 stories are stable.
5. **User Story 6 (P3)** and **Polish (Phase 9)** are final steps.

## Implementation Strategy

1. **MVP**: Complete Phase 1, 2, and 3 to have a working Auth system with Role-based redirection.
2. **Core Product**: Add Phase 4 (Patients) and Phase 5 (Appointments).
3. **Pro Value**: Add Phase 6 (AI) and Phase 7 (Prescriptions).
4. **Final SaaS**: Add Phase 8 (Analytics) and Phase 9 (Polish).
