const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    index: true,
  },
  description: {
    type: String,
    default: '',
  },
  content: {
    type: String,
    default: '',
  },
  source: {
    type: String,
    required: true,
  },
  sourceUrl: {
    type: String,
    required: true,
    unique: true,
  },
  imageUrl: {
    type: String,
    default: '',
  },
  author: {
    type: String,
    default: 'Unknown',
  },
  country: {
    type: String,
    default: 'Global',
    index: true,
  },
  region: {
    type: String,
    enum: [
      'North America', 'South America', 'Europe', 'Middle East',
      'Central Asia', 'South Asia', 'East Asia', 'Southeast Asia',
      'Africa', 'Oceania', 'Arctic', 'Global'
    ],
    default: 'Global',
    index: true,
  },
  category: {
    type: String,
    enum: [
      'war', 'diplomacy', 'sanctions', 'terrorism', 'cyber',
      'trade', 'military', 'nuclear', 'humanitarian', 'election',
      'alliance', 'territorial', 'intelligence', 'other'
    ],
    default: 'other',
    index: true,
  },
  sentiment: {
    score: { type: Number, default: 0, min: -1, max: 1 },
    label: {
      type: String,
      enum: ['positive', 'negative', 'neutral'],
      default: 'neutral',
    },
  },
  conflictType: {
    type: String,
    default: '',
  },
  tags: [{
    type: String,
  }],
  relatedConflict: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Conflict',
  },
  views: {
    type: Number,
    default: 0,
  },
  publishedAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Text index for search
articleSchema.index({ title: 'text', description: 'text', content: 'text' });

// Compound indexes for common queries
articleSchema.index({ region: 1, publishedAt: -1 });
articleSchema.index({ category: 1, publishedAt: -1 });
articleSchema.index({ 'sentiment.label': 1, publishedAt: -1 });

module.exports = mongoose.model('Article', articleSchema);
