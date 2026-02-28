import React, { useState } from 'react';
import aiService from '../services/aiService';

const AIDiagnosisTool = ({ patientId, token, onAnalysisComplete }) => {
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    const symptomList = symptoms.split(',').map(s => s.trim()).filter(s => s !== '');

    try {
      const data = await aiService.symptomCheck(patientId, symptomList, token);
      setResult(data.aiResponse);
      setLoading(false);
      if (onAnalysisComplete) onAnalysisComplete();
    } catch (err) {
      setError(err.response?.data?.message || 'AI Analysis failed');
      setLoading(false);
    }
  };

  return (
    <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
      <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center">
        <span className="mr-2">✨</span> Smart AI Symptom Analysis
      </h3>
      
      <form onSubmit={handleAnalyze} className="mb-6">
        <label className="block text-blue-700 text-sm font-semibold mb-2">
          Enter Symptoms (comma separated)
        </label>
        <textarea
          className="w-full p-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none h-24"
          placeholder="e.g. fever, cough, fatigue"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          required
        ></textarea>
        <button
          type="submit"
          disabled={loading}
          className="mt-3 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-300"
        >
          {loading ? 'Analyzing with Gemini AI...' : 'Start Analysis'}
        </button>
      </form>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm mb-4">{error}</div>}

      {result && (
        <div className="bg-white p-5 rounded-lg border border-blue-200 shadow-sm animate-fade-in">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-gray-800">AI Findings</h4>
            <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
              result.riskLevel === 'High' ? 'bg-red-100 text-red-700' :
              result.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-green-100 text-green-700'
            }`}>
              {result.riskLevel} Risk
            </span>
          </div>

          <div className="mb-4">
            <p className="text-sm font-semibold text-gray-600 mb-1">Possible Conditions:</p>
            <div className="flex flex-wrap gap-2">
              {result.possibleConditions.map((c, i) => (
                <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">{c}</span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-600 mb-1">Suggested Tests:</p>
            <ul className="list-disc list-inside text-xs text-gray-700">
              {result.suggestedTests.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>
          
          {result.fallback && (
            <p className="mt-4 text-[10px] text-gray-400 italic">
              Note: This is a fallback response. Real-time AI analysis is currently unavailable.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default AIDiagnosisTool;
