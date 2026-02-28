const User = require('../models/User');
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const DiagnosisLog = require('../models/DiagnosisLog');

// @desc    Get Admin Dashboard Stats
// @route   GET /api/analytics/admin
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  const totalPatients = await Patient.countDocuments();
  const totalDoctors = await User.countDocuments({ role: 'Doctor' });
  const totalAppointments = await Appointment.countDocuments();
  
  // Monthly appointments aggregation
  const monthlyAppointments = await Appointment.aggregate([
    {
      $group: {
        _id: { $month: '$date' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  // Common diagnosis aggregation
  const commonDiagnoses = await DiagnosisLog.aggregate([
    { $unwind: '$aiResponse.possibleConditions' },
    {
      $group: {
        _id: '$aiResponse.possibleConditions',
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    { $limit: 5 },
  ]);

  res.json({
    totalPatients,
    totalDoctors,
    totalAppointments,
    monthlyAppointments,
    commonDiagnoses,
    simulatedRevenue: totalAppointments * 150, // Example logic
  });
};

// @desc    Get Doctor Dashboard Stats
// @route   GET /api/analytics/doctor
// @access  Private/Doctor
const getDoctorStats = async (req, res) => {
  const doctorId = req.user._id;

  const totalAppointments = await Appointment.countDocuments({ doctorId });
  const totalPrescriptions = await Prescription.countDocuments({ doctorId });
  
  // Daily appointments for current month
  const dailyStats = await Appointment.aggregate([
    { 
      $match: { 
        doctorId,
        date: { 
          $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          $lte: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0)
        } 
      } 
    },
    {
      $group: {
        _id: { $dayOfMonth: '$date' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.json({
    totalAppointments,
    totalPrescriptions,
    dailyStats,
  });
};

module.exports = {
  getAdminStats,
  getDoctorStats,
};
