const express = require('express');
const { getAdminStats, getDoctorStats } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

router.route('/admin')
  .get(protect, authorize('Admin'), getAdminStats);

router.route('/doctor')
  .get(protect, authorize('Doctor'), getDoctorStats);

module.exports = router;
