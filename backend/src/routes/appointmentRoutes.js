const express = require('express');
const {
  bookAppointment,
  getAppointments,
  updateAppointmentStatus,
  getDoctorAppointments,
} = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getAppointments)
  .post(protect, bookAppointment);

router.route('/:id/status')
  .put(protect, updateAppointmentStatus);

router.route('/doctor/:id')
  .get(protect, getDoctorAppointments);

module.exports = router;
