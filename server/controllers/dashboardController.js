const Article = require('../models/Article');
const Conflict = require('../models/Conflict');
const Alert = require('../models/Alert');
const logger = require('../utils/logger');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
exports.getStats = async (req, res, next) => {
  try {
    const now = new Date();
    const last24h = new Date(now - 24 * 60 * 60 * 1000);
    const last7d = new Date(now - 7 * 24 * 60 * 60 * 1000);
    const last30d = new Date(now - 30 * 24 * 60 * 60 * 1000);

    // Parallel aggregation for performance
    const [
      totalArticles,
      articles24h,
      activeConflicts,
      activeAlerts,
      sentimentBreakdown,
      regionBreakdown,
      categoryBreakdown,
      trendData,
      topConflicts,
    ] = await Promise.all([
      Article.countDocuments(),
      Article.countDocuments({ publishedAt: { $gte: last24h } }),
      Conflict.countDocuments({ status: { $in: ['active', 'escalating'] } }),
      Alert.countDocuments({ isActive: true }),
      
      // Sentiment distribution
      Article.aggregate([
        { $match: { publishedAt: { $gte: last7d } } },
        { $group: { _id: '$sentiment.label', count: { $sum: 1 } } },
      ]),
      
      // Articles per region
      Article.aggregate([
        { $match: { publishedAt: { $gte: last7d } } },
        { $group: { _id: '$region', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      
      // Articles per category
      Article.aggregate([
        { $match: { publishedAt: { $gte: last7d } } },
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      
      // Daily trend (last 30 days)
      Article.aggregate([
        { $match: { publishedAt: { $gte: last30d } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$publishedAt' } },
            count: { $sum: 1 },
            avgSentiment: { $avg: '$sentiment.score' },
          },
        },
        { $sort: { _id: 1 } },
      ]),
      
      // Top 5 most severe conflicts
      Conflict.find({ status: { $in: ['active', 'escalating'] } })
        .sort({ severity: -1 })
        .limit(5)
        .select('name severity status region countries')
        .lean(),
    ]);

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalArticles,
          articles24h,
          activeConflicts,
          activeAlerts,
        },
        sentimentBreakdown,
        regionBreakdown,
        categoryBreakdown,
        trendData,
        topConflicts,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get active alerts
// @route   GET /api/alerts
exports.getAlerts = async (req, res, next) => {
  try {
    const alerts = await Alert.find({ isActive: true })
      .sort({ severity: 1, createdAt: -1 })
      .populate('relatedConflict', 'name severity')
      .lean();

    res.status(200).json({ success: true, data: alerts });
  } catch (error) {
    next(error);
  }
};
