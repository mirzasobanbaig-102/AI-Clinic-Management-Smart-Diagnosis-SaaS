const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const DiagnosisLog = require('../models/DiagnosisLog');
const Prescription = require('../models/Prescription');

// @desc    Get all patients
// @route   GET /api/patients
// @access  Private
const getPatients = async (req, res) => {
  const patients = await Patient.find({});
  res.json(patients);
};

// @desc    Get patient by ID
// @route   GET /api/patients/:id
// @access  Private
const getPatientById = async (req, res) => {
  const patient = await Patient.findById(req.params.id);

  if (patient) {
    res.json(patient);
  } else {
    res.status(404);
    throw new Error('Patient not found');
  }
};

// @desc    Create a patient
// @route   POST /api/patients
// @access  Private
const createPatient = async (req, res) => {
  const { name, age, gender, contact } = req.body;

  const patient = new Patient({
    name,
    age,
    gender,
    contact,
    createdBy: req.user._id,
  });

  const createdPatient = await patient.save();
  res.status(201).json(createdPatient);
};

// @desc    Update a patient
// @route   PUT /api/patients/:id
// @access  Private
const updatePatient = async (req, res) => {
  const { name, age, gender, contact } = req.body;

  const patient = await Patient.findById(req.params.id);

  if (patient) {
    patient.name = name || patient.name;
    patient.age = age || patient.age;
    patient.gender = gender || patient.gender;
    patient.contact = contact || patient.contact;

    const updatedPatient = await patient.save();
    res.json(updatedPatient);
  } else {
    res.status(404);
    throw new Error('Patient not found');
  }
};

// @desc    Delete a patient
// @route   DELETE /api/patients/:id
// @access  Private/Admin
const deletePatient = async (req, res) => {
  const patient = await Patient.findById(req.params.id);

  if (patient) {
    await patient.deleteOne();
    res.json({ message: 'Patient removed' });
  } else {
    res.status(404);
    throw new Error('Patient not found');
  }
};

// @desc    Get patient medical timeline
// @route   GET /api/patients/:id/timeline
// @access  Private
const getPatientTimeline = async (req, res) => {
  const patient = await Patient.findById(req.params.id);

  if (!patient) {
    res.status(404);
    throw new Error('Patient not found');
  }

  // Get appointments
  const appointments = await Appointment.find({ patientId: req.params.id })
    .populate('doctorId', 'name')
    .sort({ date: -1 });

  // Get AI Diagnosis logs
  const diagnosisLogs = await DiagnosisLog.find({ patientId: req.params.id })
    .populate('doctorId', 'name')
    .sort({ createdAt: -1 });

  // Get Prescriptions
  const prescriptions = await Prescription.find({ patientId: req.params.id })
    .populate('doctorId', 'name')
    .sort({ createdAt: -1 });

  // Map to timeline format
  const appointmentEvents = appointments.map(app => ({
    type: 'appointment',
    title: `Appointment with Dr. ${app.doctorId?.name || 'Unknown'}`,
    date: app.date,
    description: `Status: ${app.status}`,
    data: app
  }));

  const diagnosisEvents = diagnosisLogs.map(log => ({
    type: 'diagnosis',
    title: `AI Diagnosis Analysis`,
    date: log.createdAt,
    description: `Risk Level: ${log.riskLevel}. Symptoms: ${log.symptoms.join(', ')}`,
    data: log
  }));

  const prescriptionEvents = prescriptions.map(p => ({
    type: 'prescription',
    title: `Prescription issued by Dr. ${p.doctorId?.name || 'Unknown'}`,
    date: p.createdAt,
    description: `${p.medicines.length} medicines prescribed.`,
    data: p
  }));

  // Combine and sort
  const timeline = [...appointmentEvents, ...diagnosisEvents, ...prescriptionEvents];

  res.json({
    patientName: patient.name,
    timeline: timeline.sort((a, b) => new Date(b.date) - new Date(a.date)),
  });
};

module.exports = {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
  getPatientTimeline,
};
