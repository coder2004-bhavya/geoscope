const mongoose = require('mongoose');

const conflictSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    unique: true,
  },
  description: {
    type: String,
    default: '',
  },
  countries: [{
    type: String,
    required: true,
  }],
  region: {
    type: String,
    enum: [
      'North America', 'South America', 'Europe', 'Middle East',
      'Central Asia', 'South Asia', 'East Asia', 'Southeast Asia',
      'Africa', 'Oceania', 'Arctic', 'Global'
    ],
    required: true,
  },
  type: {
    type: String,
    enum: ['war', 'civil-war', 'insurgency', 'territorial-dispute', 'sanctions',
           'trade-war', 'cyber-conflict', 'proxy-war', 'cold-conflict', 'other'],
    default: 'other',
  },
  status: {
    type: String,
    enum: ['active', 'escalating', 'de-escalating', 'frozen', 'resolved'],
    default: 'active',
  },
  severity: {
    type: Number,
    min: 1,
    max: 10,
    default: 5,
  },
  casualties: {
    type: String,
    default: 'Unknown',
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
  },
  coordinates: {
    lat: { type: Number, default: 0 },
    lng: { type: Number, default: 0 },
  },
  articles: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Article',
  }],
  timeline: [{
    date: Date,
    event: String,
    severity: Number,
  }],
  summary: {
    type: String,
    default: '',
  },
  imageUrl: {
    type: String,
    default: '',
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

conflictSchema.pre('save', function () {
  this.updatedAt = Date.now();
});

conflictSchema.index({ status: 1, severity: -1 });
conflictSchema.index({ region: 1, status: 1 });

module.exports = mongoose.model('Conflict', conflictSchema);
