const express = require('express');
const { symptomCheck, getPatientDiagnosisLogs } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');
const { proOnly } = require('../middleware/planMiddleware');

const router = express.Router();

router.route('/symptom-check')
  .post(protect, proOnly, symptomCheck);

router.route('/patient/:id')
  .get(protect, getPatientDiagnosisLogs);

module.exports = router;
