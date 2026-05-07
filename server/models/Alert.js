const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  message: {
    type: String,
    required: true,
  },
  severity: {
    type: String,
    enum: ['critical', 'warning', 'info'],
    default: 'info',
  },
  region: {
    type: String,
    default: 'Global',
  },
  country: {
    type: String,
    default: '',
  },
  relatedConflict: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Conflict',
  },
  relatedArticle: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Article',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

alertSchema.index({ isActive: 1, severity: 1, createdAt: -1 });
alertSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL index

module.exports = mongoose.model('Alert', alertSchema);
