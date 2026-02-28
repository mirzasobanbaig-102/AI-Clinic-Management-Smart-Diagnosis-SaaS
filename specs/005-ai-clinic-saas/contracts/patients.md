# Patients API Contracts

## GET /api/patients
- **Description**: Lists patients (filtered by RBAC).
- **Response**: { success: true, patients: [Patient] }

## POST /api/patients
- **Description**: Creates a new patient profile.
- **Request Body**: { name, age, gender, contact }
- **Response**: { success: true, patient: Patient }

## GET /api/patients/:id/timeline
- **Description**: Retrieves a patient's medical history timeline.
- **Response**: { success: true, timeline: [{ type: 'appointment'|'prescription'|'diagnosis', date, data: {} }] }
