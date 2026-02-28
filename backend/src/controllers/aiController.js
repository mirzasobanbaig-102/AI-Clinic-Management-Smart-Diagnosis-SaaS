const DiagnosisLog = require('../models/DiagnosisLog');
const { analyzeSymptoms } = require('../utils/geminiAI');

// @desc    Perform AI symptom check
// @route   POST /api/ai/symptom-check
// @access  Private/Pro
const symptomCheck = async (req, res) => {
  const { patientId, symptoms } = req.body;

  if (!symptoms || symptoms.length === 0) {
    res.status(400);
    throw new Error('Please provide at least one symptom');
  }

  const aiResponse = await analyzeSymptoms(symptoms);

  const diagnosisLog = new DiagnosisLog({
    patientId,
    doctorId: req.user._id,
    symptoms,
    aiResponse,
    riskLevel: aiResponse.riskLevel,
  });

  const createdLog = await diagnosisLog.save();
  res.status(201).json(createdLog);
};

// @desc    Get AI diagnosis logs for a patient
// @route   GET /api/ai/patient/:id
// @access  Private
const getPatientDiagnosisLogs = async (req, res) => {
  const logs = await DiagnosisLog.find({ patientId: req.params.id })
    .populate('doctorId', 'name')
    .sort({ createdAt: -1 });
  res.json(logs);
};

module.exports = {
  symptomCheck,
  getPatientDiagnosisLogs,
};
