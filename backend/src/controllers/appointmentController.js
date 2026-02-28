const Appointment = require('../models/Appointment');

// @desc    Book a new appointment
// @route   POST /api/appointments
// @access  Private
const bookAppointment = async (req, res) => {
  const { patientId, doctorId, date } = req.body;

  const appointment = new Appointment({
    patientId,
    doctorId,
    date,
  });

  const createdAppointment = await appointment.save();
  res.status(201).json(createdAppointment);
};

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
  // Logic: Filter based on role (Admin sees all, Doctor sees their own, Receptionist sees all)
  let filter = {};
  if (req.user.role === 'Doctor') {
    filter = { doctorId: req.user._id };
  }

  const appointments = await Appointment.find(filter)
    .populate('patientId', 'name')
    .populate('doctorId', 'name');
  res.json(appointments);
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id/status
// @access  Private
const updateAppointmentStatus = async (req, res) => {
  const { status } = req.body;

  const appointment = await Appointment.findById(req.params.id);

  if (appointment) {
    appointment.status = status || appointment.status;
    const updatedAppointment = await appointment.save();
    res.json(updatedAppointment);
  } else {
    res.status(404);
    throw new Error('Appointment not found');
  }
};

// @desc    Get appointments for a specific doctor
// @route   GET /api/appointments/doctor/:id
// @access  Private
const getDoctorAppointments = async (req, res) => {
  const appointments = await Appointment.find({ doctorId: req.params.id })
    .populate('patientId', 'name');
  res.json(appointments);
};

module.exports = {
  bookAppointment,
  getAppointments,
  updateAppointmentStatus,
  getDoctorAppointments,
};
