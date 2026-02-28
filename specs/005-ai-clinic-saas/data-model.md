# Data Model: AI Clinic Management SaaS

## Entities

### User
- **_id**: ObjectId
- **name**: String (Required)
- **email**: String (Required, Unique, Index)
- **password**: String (Required, Hashed)
- **role**: Enum ['Admin', 'Doctor', 'Receptionist', 'Patient'] (Required)
- **subscriptionPlan**: Enum ['free', 'pro'] (Default: 'free')
- **createdAt**: Date (Timestamp)

### Patient
- **_id**: ObjectId
- **name**: String (Required)
- **age**: Number (Required)
- **gender**: Enum ['Male', 'Female', 'Other']
- **contact**: String
- **createdBy**: ObjectId (Ref: User, Receptionist or Doctor)
- **createdAt**: Date (Timestamp)

### Appointment
- **_id**: ObjectId
- **patientId**: ObjectId (Ref: Patient, Required)
- **doctorId**: ObjectId (Ref: User, Required)
- **date**: Date (Required, Index)
- **status**: Enum ['pending', 'confirmed', 'completed', 'cancelled'] (Default: 'pending')
- **createdAt**: Date (Timestamp)

### Prescription
- **_id**: ObjectId
- **patientId**: ObjectId (Ref: Patient, Required)
- **doctorId**: ObjectId (Ref: User, Required)
- **medicines**: [{ name: String, dosage: String, duration: String }] (Required)
- **instructions**: String
- **createdAt**: Date (Timestamp)

### DiagnosisLog
- **_id**: ObjectId
- **patientId**: ObjectId (Ref: Patient, Required)
- **doctorId**: ObjectId (Ref: User, Required)
- **symptoms**: [String] (Required)
- **aiResponse**: { possibleConditions: [String], riskLevel: String, suggestedTests: [String] }
- **riskLevel**: String (Derived from AI)
- **createdAt**: Date (Timestamp)

## Relationships
- **User (Doctor/Patient)** 1:N **Appointment**
- **Patient** 1:N **Appointment**, **Prescription**, **DiagnosisLog**
- **Doctor** 1:N **Prescription**, **DiagnosisLog**

## Validation Rules
- Appointments cannot be booked for past dates.
- AI symptom analysis restricted to Users with `subscriptionPlan: 'pro'`.
- Passwords MUST be hashed with `bcrypt` (rounds=10).
