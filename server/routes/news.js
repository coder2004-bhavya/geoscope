const express = require('express');
const router = express.Router();
const { getArticles, getArticle, toggleBookmark, getBookmarks } = require('../controllers/newsController');
const { protect, optionalAuth } = require('../middleware/auth');

router.get('/', optionalAuth, getArticles);
router.get('/bookmarks', protect, getBookmarks);
router.get('/:id', optionalAuth, getArticle);
router.post('/:id/bookmark', protect, toggleBookmark);

module.exports = router;
