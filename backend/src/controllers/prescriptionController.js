const Prescription = require('../models/Prescription');
const Patient = require('../models/Patient');
const User = require('../models/User');
const { generatePrescriptionPDF } = require('../utils/pdfGenerator');

// @desc    Create a new prescription
// @route   POST /api/prescriptions
// @access  Private/Doctor
const createPrescription = async (req, res) => {
  const { patientId, medicines, instructions } = req.body;

  const prescription = new Prescription({
    patientId,
    doctorId: req.user._id,
    medicines,
    instructions,
  });

  const createdPrescription = await prescription.save();
  res.status(201).json(createdPrescription);
};

// @desc    Get prescriptions for a patient
// @route   GET /api/prescriptions/patient/:id
// @access  Private
const getPatientPrescriptions = async (req, res) => {
  const prescriptions = await Prescription.find({ patientId: req.params.id })
    .populate('doctorId', 'name')
    .sort({ createdAt: -1 });
  res.json(prescriptions);
};

// @desc    Download prescription PDF
// @route   GET /api/prescriptions/:id/download
// @access  Private
const downloadPrescription = async (req, res) => {
  const prescription = await Prescription.findById(req.params.id);
  
  if (!prescription) {
    res.status(404);
    throw new Error('Prescription not found');
  }

  const patient = await Patient.findById(prescription.patientId);
  const doctor = await User.findById(prescription.doctorId);

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=prescription_${prescription._id}.pdf`);

  generatePrescriptionPDF(prescription, patient, doctor, res);
};

module.exports = {
  createPrescription,
  getPatientPrescriptions,
  downloadPrescription,
};
