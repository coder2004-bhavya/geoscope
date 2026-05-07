const Conflict = require('../models/Conflict');
const logger = require('../utils/logger');

// @desc    Get all conflicts
// @route   GET /api/conflicts
exports.getConflicts = async (req, res, next) => {
  try {
    const { status, region, sortBy = 'severity', order = 'desc' } = req.query;

    const query = {};
    if (status && status !== 'all') query.status = status;
    if (region && region !== 'all') query.region = region;

    const sort = { [sortBy]: order === 'desc' ? -1 : 1 };

    const conflicts = await Conflict.find(query)
      .sort(sort)
      .populate('articles', 'title publishedAt sentiment')
      .lean();

    res.status(200).json({
      success: true,
      data: conflicts,
      total: conflicts.length,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single conflict with full details
// @route   GET /api/conflicts/:id
exports.getConflict = async (req, res, next) => {
  try {
    const conflict = await Conflict.findById(req.params.id)
      .populate('articles');

    if (!conflict) {
      return res.status(404).json({ success: false, message: 'Conflict not found' });
    }

    res.status(200).json({ success: true, data: conflict });
  } catch (error) {
    next(error);
  }
};

// @desc    Get map hotspot data (GeoJSON-like)
// @route   GET /api/map/hotspots
exports.getHotspots = async (req, res, next) => {
  try {
    const conflicts = await Conflict.find({ status: { $ne: 'resolved' } })
      .select('name countries region type status severity coordinates casualties summary')
      .sort({ severity: -1 })
      .lean();

    const hotspots = conflicts.map(c => ({
      id: c._id,
      name: c.name,
      countries: c.countries,
      region: c.region,
      type: c.type,
      status: c.status,
      severity: c.severity,
      casualties: c.casualties,
      summary: c.summary,
      position: [c.coordinates.lat, c.coordinates.lng],
    }));

    res.status(200).json({ success: true, data: hotspots });
  } catch (error) {
    next(error);
  }
};
