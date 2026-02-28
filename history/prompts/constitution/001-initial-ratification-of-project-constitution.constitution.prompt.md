---
id: 001
title: Initial Ratification of Project Constitution
stage: constitution
date: 2026-03-01
surface: agent
model: Gemini 2.0 Flash
feature: none
branch: master
user: MIRZA SOBAN BAIG
command: /sp.constitution
labels: ["constitution", "initialization", "mern", "saas"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

Build a production-ready AI Clinic Management SaaS using MERN stack.

Architecture:
- Clean MVC structure
- Folders: config, models, controllers, routes, middleware, utils
- Centralized error handling
- Async/await with try/catch
- No hardcoded secrets (.env required)

Tech Stack:
- MongoDB + Mongoose
- Express
- React
- Node
- JWT authentication
- Role-Based Access Control
- Recharts/Chart.js for analytics
- Gemini/OpenAI API for AI features

Roles (mandatory):
- Admin
- Doctor
- Receptionist
- Patient

Auth Rules:
- bcrypt password hashing
- JWT with expiry
- Role-based middleware
- Protected routes
- Subscription field: free | pro

Core Modules:
1. Users (register, login, role, subscriptionPlan)
2. Patients (CRUD, medical history timeline)
3. Appointments (book, cancel, status: pending/confirmed/completed)
4. Prescriptions (medicines[], dosage, notes, PDF generation)
5. DiagnosisLogs (symptoms, aiResponse, riskLevel, timestamps)

AI Rules:
- AI enhances system but never blocks it
- If AI fails → return graceful fallback message
- AI only available for Pro users
- Structured AI JSON response:
  { possibleConditions, riskLevel, suggestedTests }

SaaS Layer:
Free Plan:
- Limited patients
- No AI
Pro Plan:
- Unlimited patients
- AI enabled
- Advanced analytics
Enforce via middleware.

Analytics:
Admin:
- Total patients
- Total doctors
- Monthly appointments
- Simulated revenue
- Most common diagnosis

Doctor:
- Daily appointments
- Monthly stats
- Prescription count

Frontend:
- Clean medical UI
- Sidebar navigation
- Responsive layout
- Loading states
- Form validation
- Role-based dashboards

System must be scalable, deployable, and startup-ready.

## Response snapshot

Created the initial project constitution at `.specify/memory/constitution.md`. 
The constitution defines six core principles:
1. Clean MVC Architecture
2. Security & RBAC
3. AI-Enhanced, Non-Blocking Systems
4. SaaS Layer & Subscription Enforcement
5. Data-Driven Insights & Analytics
6. Scalable & Startup-Ready Codebase

It also defines the tech stack, core modules, and SaaS plan constraints.

## Outcome

- ✅ Impact: Established the core architectural and business principles for the AI Clinic SaaS.
- 🧪 Tests: none
- 📁 Files: .specify/memory/constitution.md
- 🔁 Next prompts: /sp.specify for initial feature set.
- 🧠 Reflection: Successfully integrated the user's detailed requirements into the project constitution.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): null
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
