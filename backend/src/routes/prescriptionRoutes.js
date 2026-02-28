const express = require('express');
const {
  createPrescription,
  getPatientPrescriptions,
  downloadPrescription,
} = require('../controllers/prescriptionController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

router.route('/')
  .post(protect, authorize('Doctor'), createPrescription);

router.route('/patient/:id')
  .get(protect, getPatientPrescriptions);

router.route('/:id/download')
  .get(protect, downloadPrescription);

module.exports = router;
