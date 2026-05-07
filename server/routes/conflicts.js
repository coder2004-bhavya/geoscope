const express = require('express');
const router = express.Router();
const { getConflicts, getConflict, getHotspots } = require('../controllers/conflictController');

router.get('/', getConflicts);
router.get('/:id', getConflict);

module.exports = router;
