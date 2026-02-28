<!--
Sync Impact Report
- Version change: N/A -> 1.0.0 (Initial Ratification)
- List of modified principles:
    - [PRINCIPLE_1_NAME] -> Clean MVC Architecture
    - [PRINCIPLE_2_NAME] -> Security & Role-Based Access Control (RBAC)
    - [PRINCIPLE_3_NAME] -> AI-Enhanced, Non-Blocking Systems
    - [PRINCIPLE_4_NAME] -> SaaS Layer & Subscription Enforcement
    - [PRINCIPLE_5_NAME] -> Data-Driven Insights & Analytics
    - [PRINCIPLE_6_NAME] -> Scalable & Startup-Ready Codebase
- Added sections:
    - Tech Stack & Core Modules
    - Development Workflow & SaaS Rules
- Removed sections: None
- Templates requiring updates:
    - .specify/templates/plan-template.md (✅ aligned via Constitution Check)
    - .specify/templates/spec-template.md (✅ aligned)
    - .specify/templates/tasks-template.md (✅ aligned)
- Follow-up TODOs: None
-->

# AI Clinic Management + Smart Diagnosis SaaS Constitution

## Core Principles

### I. Clean MVC Architecture
All backend logic MUST follow a strict Model-View-Controller (MVC) pattern. The project structure is organized into `config`, `models`, `controllers`, `routes`, `middleware`, and `utils`. Asynchronous operations MUST use `async/await` with robust `try/catch` blocks and centralized error handling. Hardcoded secrets are FORBIDDEN; all sensitive configuration MUST reside in `.env` files.

### II. Security & Role-Based Access Control (RBAC)
The system MUST enforce mandatory roles: Admin, Doctor, Receptionist, and Patient. Authentication MUST use `bcrypt` for password hashing and `JWT` with a defined expiry for session management. All sensitive routes MUST be protected by role-aware middleware to ensure strict access control.

### III. AI-Enhanced, Non-Blocking Systems
AI capabilities (via Gemini or OpenAI APIs) SHOULD enhance the user experience but MUST NEVER block core system functionality. If an AI service is unavailable or fails, the system MUST return a graceful fallback message. AI features are exclusively available to 'Pro' users and MUST return structured JSON responses containing `possibleConditions`, `riskLevel`, and `suggestedTests`.

### IV. SaaS Layer & Subscription Enforcement
The application MUST distinguish between 'Free' and 'Pro' subscription plans. The 'Free' plan is limited to a set number of patients and excludes AI features. The 'Pro' plan offers unlimited patients, AI diagnostics, and advanced analytics. These constraints MUST be enforced via API middleware.

### V. Data-Driven Insights & Analytics
Dashboards MUST provide role-specific insights using `Recharts` or `Chart.js`. 
- **Admin**: Total patients/doctors, monthly appointments, simulated revenue, and common diagnoses.
- **Doctor**: Daily appointments, monthly statistics, and prescription counts.
Analytics MUST be accurate and performant.

### VI. Scalable & Startup-Ready Codebase
Implementation MUST prioritize modularity, clear documentation, and deployment readiness. The frontend MUST be responsive, provide clear loading states, and include comprehensive form validation. Logic should be consolidated into clean abstractions to avoid redundancy.

## Tech Stack & Core Modules

### Technology Stack
- **Database**: MongoDB with Mongoose ODM
- **Backend**: Node.js with Express framework
- **Frontend**: React (TypeScript preferred)
- **Authentication**: JWT & bcrypt
- **Analytics**: Recharts or Chart.js
- **AI Integration**: Gemini / OpenAI API

### Core Modules
1. **Users**: Registration, Login, RBAC, Subscription Management.
2. **Patients**: CRUD operations, Medical History Timeline.
3. **Appointments**: Booking, Cancellation, Status tracking (Pending/Confirmed/Completed).
4. **Prescriptions**: Medication lists, Dosage, Notes, PDF Generation.
5. **Diagnosis Logs**: Symptom tracking, AI Analysis, Risk Assessment.

## Development Workflow & SaaS Rules

### SaaS Plan Constraints
- **Free Plan**: Limited patients (e.g., 50), No AI features.
- **Pro Plan**: Unlimited patients, AI enabled, Advanced Analytics.
*Plan enforcement MUST happen at the middleware layer before controller execution.*

### AI Integration Standards
All AI requests MUST be wrapped in a timeout and error handler. The system MUST remain fully functional for basic tasks even if the AI provider is down.

## Governance
This constitution is the authoritative source for project standards. All architectural decisions MUST align with these principles. Significant deviations require a formal update to this document and a corresponding version bump.

- **Amendment Procedure**: Principles can be added or modified via PRs that update this file.
- **Compliance**: All code reviews MUST verify adherence to these principles.
- **Versioning**: Follows Semantic Versioning (MAJOR.MINOR.PATCH).

**Version**: 1.0.0 | **Ratified**: 2026-03-01 | **Last Amended**: 2026-03-01
