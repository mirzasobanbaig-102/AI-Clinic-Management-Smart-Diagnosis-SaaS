const express = require('express');
const {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
  getPatientTimeline,
} = require('../controllers/patientController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

router
  .route('/')
  .get(protect, authorize('Admin', 'Doctor', 'Receptionist'), getPatients)
  .post(protect, authorize('Admin', 'Doctor', 'Receptionist'), createPatient);

router
  .route('/:id')
  .get(protect, authorize('Admin', 'Doctor', 'Receptionist'), getPatientById)
  .put(protect, authorize('Admin', 'Doctor', 'Receptionist'), updatePatient)
  .delete(protect, authorize('Admin'), deletePatient);

router
  .route('/:id/timeline')
  .get(protect, authorize('Admin', 'Doctor', 'Receptionist'), getPatientTimeline);

module.exports = router;
