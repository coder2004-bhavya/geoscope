const express = require('express');
const router = express.Router();
const { getStats, getAlerts } = require('../controllers/dashboardController');
const { getHotspots } = require('../controllers/conflictController');

router.get('/stats', getStats);
router.get('/alerts', getAlerts);
router.get('/hotspots', getHotspots);

module.exports = router;
