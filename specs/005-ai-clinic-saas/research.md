# Research: AI Clinic Management SaaS

## Technical Decisions

### AI Service Integration
- **Decision**: Primary: Google Gemini API (via `@google/generative-ai`), Fallback: OpenAI GPT-3.5/4.
- **Rationale**: Gemini offers a generous free tier for prototyping and excellent structured JSON output capabilities.
- **Alternatives considered**: Claude (AWS Bedrock), but Gemini is more accessible for MERN startups.

### PDF Generation
- **Decision**: `jspdf` for frontend generation or `pdfkit` for backend.
- **Rationale**: `pdfkit` on the backend allows for more consistent styling and offloads processing from the client.
- **Alternatives considered**: `html2pdf.js` (CSS styling is easier but less reliable for multi-page medical docs).

### Dashboard Analytics
- **Decision**: `Recharts` for React.
- **Rationale**: Declarative, responsive, and highly customizable for medical data visualization.
- **Alternatives considered**: `Chart.js` (powerful but more imperative).

### Cloud Storage (for possible uploads/PDFs)
- **Decision**: `Cloudinary`.
- **Rationale**: Industry standard for MERN, easy integration for doctor/patient profile pictures or stored PDFs.

## Dependencies & Best Practices
- **Mongoose**: Use `.populate()` for relations but consider aggregation pipelines for analytics to ensure performance.
- **JWT**: Store in `HttpOnly` cookies for better security against XSS.
- **Middleware**: Centralized error handling middleware is mandatory to avoid repeating try/catch blocks in controllers.
