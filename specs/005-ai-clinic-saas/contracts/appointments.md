# Appointments API Contracts

## POST /api/appointments/book
- **Description**: Books an appointment.
- **Request Body**: { patientId, doctorId, date }
- **Response**: { success: true, appointment: Appointment }

## PUT /api/appointments/:id/status
- **Description**: Updates appointment status.
- **Request Body**: { status: 'pending'|'confirmed'|'completed'|'cancelled' }
- **Response**: { success: true, appointment: Appointment }
