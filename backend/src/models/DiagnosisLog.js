const mongoose = require('mongoose');

const diagnosisLogSchema = mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Patient',
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    symptoms: {
      type: [String],
      required: true,
    },
    aiResponse: {
      possibleConditions: [String],
      riskLevel: String,
      suggestedTests: [String],
    },
    riskLevel: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const DiagnosisLog = mongoose.model('DiagnosisLog', diagnosisLogSchema);

module.exports = DiagnosisLog;
