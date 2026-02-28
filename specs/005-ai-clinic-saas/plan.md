# Implementation Plan: AI Clinic Management SaaS

**Branch**: `005-ai-clinic-saas` | **Date**: 2026-03-01 | **Spec**: [specs/005-ai-clinic-saas/spec.md](spec.md)
**Input**: Feature specification from `/specs/005-ai-clinic-saas/spec.md`

## Summary
Build a production-ready MERN-based AI Clinic Management SaaS with role-based dashboards, automated appointment scheduling, PDF prescription generation, and AI-powered smart diagnosis for Pro-tier users.

## Technical Context

**Language/Version**: Node.js (v18+), React (v18+), TypeScript (Recommended)
**Primary Dependencies**: Express, Mongoose, JWT, bcrypt, @google/generative-ai, pdfkit, Recharts, Cloudinary
**Storage**: MongoDB (Atlas)
**Testing**: Jest (Unit/Integration), Supertest (API)
**Target Platform**: Web (Vercel/Render/Railway)
**Project Type**: Web application (Frontend + Backend)
**Performance Goals**: < 200ms API response (excluding AI), < 3s dashboard load
**Constraints**: AI features restricted to 'Pro' users; 100% RBAC compliance

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Clean MVC Architecture**: ✅ Structure follows config/models/controllers/routes pattern.
- **Security & RBAC**: ✅ JWT + middleware-based role enforcement planned.
- **AI-Enhanced, Non-Blocking**: ✅ Gemini API with error fallbacks integrated.
- **SaaS Layer & Subscription**: ✅ Plan enforcement via middleware layer.
- **Data-Driven Insights**: ✅ Recharts integration for role-specific dashboards.
- **Scalable Codebase**: ✅ Modular structure and standardized error handling.

## Project Structure

### Documentation (this feature)

```text
specs/005-ai-clinic-saas/
├── spec.md              # Requirements and scenarios
├── plan.md              # This file
├── research.md          # Technology decisions and AI patterns
├── data-model.md        # Mongoose schemas and relationships
├── quickstart.md        # Setup and environment guide
├── contracts/           # API endpoint specifications
│   ├── auth.md
│   ├── patients.md
│   ├── appointments.md
│   └── ai.md
└── checklists/          # Quality gates
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── config/          # DB and Cloudinary config
│   ├── models/          # Mongoose schemas (User, Patient, etc.)
│   ├── controllers/     # Business logic
│   ├── routes/          # Express route definitions
│   ├── middleware/      # Auth, RBAC, SaaS plan checks, Error handling
│   ├── utils/           # AI helper, PDF generator, Cloudinary upload
│   └── app.js           # Server entry point
└── tests/               # API tests

frontend/
├── src/
│   ├── components/      # UI components (Sidebar, Charts, Forms)
│   ├── pages/           # Role-specific dashboards, Login, Patients
│   ├── services/        # API calls (Axios)
│   ├── context/         # Auth and Global state
│   ├── hooks/           # Custom React hooks
│   └── App.js           # Main routing
└── tests/               # Frontend component tests
```

**Structure Decision**: Option 2: Web application (Frontend + Backend).

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| AI integration | Core value proposition | Manual diagnosis is the status quo; AI provides a competitive edge. |
| Multi-role dashboard | Complex UI logic | Generic dashboard fails to provide role-specific clinical utility. |
