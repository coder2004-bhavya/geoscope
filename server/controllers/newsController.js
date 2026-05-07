const Article = require('../models/Article');
const User = require('../models/User');
const logger = require('../utils/logger');

// @desc    Get all articles (paginated, filtered)
// @route   GET /api/news
exports.getArticles = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      region,
      category,
      sentiment,
      search,
      sortBy = 'publishedAt',
      order = 'desc',
    } = req.query;

    const query = {};

    if (region && region !== 'all') query.region = region;
    if (category && category !== 'all') query.category = category;
    if (sentiment && sentiment !== 'all') query['sentiment.label'] = sentiment;
    if (search) {
      query.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sort = { [sortBy]: order === 'desc' ? -1 : 1 };

    const [articles, total] = await Promise.all([
      Article.find(query)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit))
        .populate('relatedConflict', 'name status severity')
        .lean(),
      Article.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      data: articles,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single article
// @route   GET /api/news/:id
exports.getArticle = async (req, res, next) => {
  try {
    const article = await Article.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('relatedConflict');

    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    res.status(200).json({ success: true, data: article });
  } catch (error) {
    next(error);
  }
};

// @desc    Bookmark/unbookmark article
// @route   POST /api/news/:id/bookmark
exports.toggleBookmark = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const articleId = req.params.id;

    const index = user.bookmarks.indexOf(articleId);
    if (index > -1) {
      user.bookmarks.splice(index, 1);
    } else {
      user.bookmarks.push(articleId);
    }

    await user.save();

    res.status(200).json({
      success: true,
      bookmarked: index === -1,
      bookmarks: user.bookmarks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get bookmarked articles
// @route   GET /api/news/bookmarks
exports.getBookmarks = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'bookmarks',
      options: { sort: { publishedAt: -1 } },
    });

    res.status(200).json({
      success: true,
      data: user.bookmarks,
    });
  } catch (error) {
    next(error);
  }
};
