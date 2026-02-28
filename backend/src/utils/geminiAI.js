const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const analyzeSymptoms = async (symptoms) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
      Analyze the following patient symptoms and provide a structured JSON response.
      Symptoms: ${symptoms.join(', ')}

      The response MUST be in the following JSON format:
      {
        "possibleConditions": ["condition1", "condition2"],
        "riskLevel": "Low" | "Medium" | "High",
        "suggestedTests": ["test1", "test2"]
      }
      Do not include any other text or explanation outside the JSON.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from response if there's any wrapper text
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Failed to parse AI response');
    
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('Gemini AI Error:', error);
    // Graceful fallback as per constitution
    return {
      possibleConditions: ['Unable to analyze symptoms at this time'],
      riskLevel: 'Unknown',
      suggestedTests: ['Consult a medical professional manually'],
      fallback: true
    };
  }
};

module.exports = { analyzeSymptoms };
