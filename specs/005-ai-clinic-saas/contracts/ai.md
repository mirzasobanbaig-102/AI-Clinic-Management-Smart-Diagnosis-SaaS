# AI API Contracts

## POST /api/ai/symptom-check
- **Description**: Analyzes symptoms using AI (Pro only).
- **Request Body**: { patientId, doctorId, symptoms: [String] }
- **Response**: { success: true, aiResponse: { possibleConditions, riskLevel, suggestedTests } }
- **Errors**: 
  - 403: Forbidden (Subscription required)
  - 500: AI service failure (Returns fallback info)
