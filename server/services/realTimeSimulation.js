const Article = require('../models/Article');
const Conflict = require('../models/Conflict');
const Alert = require('../models/Alert');
const logger = require('../utils/logger');

// Realistic breaking event templates
const BREAKING_TEMPLATES = [
  { title: 'BREAKING: Military movements detected near {region} border', category: 'military', severity: 'warning' },
  { title: 'UPDATE: Diplomatic talks between {countries} enter critical phase', category: 'diplomacy', severity: 'info' },
  { title: 'ALERT: Cyber attack reported targeting {region} infrastructure', category: 'cyber', severity: 'critical' },
  { title: 'BREAKING: Ceasefire negotiations resume in {region}', category: 'diplomacy', severity: 'info' },
  { title: 'UPDATE: Naval forces deployed in {region} waters', category: 'military', severity: 'warning' },
  { title: 'ALERT: Humanitarian corridor opened in {region}', category: 'humanitarian', severity: 'info' },
  { title: 'BREAKING: Sanctions package announced targeting {countries}', category: 'sanctions', severity: 'warning' },
  { title: 'UPDATE: Intelligence reports suggest escalation in {region}', category: 'military', severity: 'critical' },
  { title: 'ALERT: UN Security Council emergency session on {region}', category: 'diplomacy', severity: 'warning' },
  { title: 'BREAKING: Missile test detected from {region}', category: 'nuclear', severity: 'critical' },
  { title: 'UPDATE: Trade restrictions expanded in {region} corridor', category: 'trade', severity: 'info' },
  { title: 'ALERT: Mass displacement reported in {region}', category: 'humanitarian', severity: 'critical' },
  { title: 'BREAKING: Air defense systems activated over {region}', category: 'military', severity: 'critical' },
  { title: 'UPDATE: Peace envoy arrives in {region} for mediation', category: 'diplomacy', severity: 'info' },
  { title: 'ALERT: Energy infrastructure targeted in {region}', category: 'cyber', severity: 'warning' },
];

const REGIONS = ['Eastern Europe', 'Middle East', 'East Asia', 'South Asia', 'West Africa', 'Southeast Asia', 'Central Asia', 'Horn of Africa', 'South China Sea', 'Korean Peninsula'];
const COUNTRY_PAIRS = ['Russia-Ukraine', 'Israel-Hamas', 'China-Taiwan', 'India-Pakistan', 'Iran-US', 'North Korea-Japan', 'China-Philippines', 'Sudan factions', 'Ethiopia-Eritrea', 'Saudi Arabia-Yemen'];
const SOURCES = ['Reuters', 'AP News', 'BBC World', 'Al Jazeera', 'CNN', 'NHK World', 'France 24', 'DW News', 'TASS', 'Xinhua'];

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateLiveEvent() {
  const template = getRandomItem(BREAKING_TEMPLATES);
  const region = getRandomItem(REGIONS);
  const countries = getRandomItem(COUNTRY_PAIRS);

  const title = template.title
    .replace('{region}', region)
    .replace('{countries}', countries);

  const sentimentScore = template.severity === 'critical' ? -(Math.random() * 0.5 + 0.5) :
                         template.severity === 'warning' ? -(Math.random() * 0.4 + 0.1) :
                         (Math.random() * 0.4 - 0.1);

  return {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
    title,
    category: template.category,
    region,
    source: getRandomItem(SOURCES),
    severity: template.severity,
    sentiment: {
      score: Math.round(sentimentScore * 1000) / 1000,
      label: sentimentScore < -0.1 ? 'negative' : sentimentScore > 0.1 ? 'positive' : 'neutral',
    },
    timestamp: new Date().toISOString(),
    isBreaking: template.title.startsWith('BREAKING'),
  };
}

function generateLiveStats() {
  const baseArticles = 1247 + Math.floor(Math.random() * 10);
  return {
    totalArticles: baseArticles + Math.floor((Date.now() % 100000) / 100),
    articles24h: 85 + Math.floor(Math.random() * 15),
    activeConflicts: 11 + (Math.random() > 0.9 ? 1 : 0),
    activeAlerts: 3 + Math.floor(Math.random() * 4),
    articlesPerMinute: (2 + Math.random() * 3).toFixed(1),
    avgSentiment: (-0.3 + Math.random() * 0.2).toFixed(2),
    regionsMonitored: 9,
    sourcesActive: 47 + Math.floor(Math.random() * 10),
  };
}

function generateConflictUpdate() {
  const conflicts = [
    { name: 'Russia-Ukraine War', region: 'Europe', severity: 10, delta: Math.random() > 0.5 ? 'stable' : 'escalating' },
    { name: 'Israel-Palestine', region: 'Middle East', severity: 10, delta: getRandomItem(['stable', 'escalating', 'de-escalating']) },
    { name: 'Sudan Civil War', region: 'Africa', severity: 9, delta: getRandomItem(['stable', 'escalating']) },
    { name: 'Taiwan Strait', region: 'East Asia', severity: 8, delta: getRandomItem(['stable', 'escalating']) },
    { name: 'India-Pakistan', region: 'South Asia', severity: 7, delta: getRandomItem(['stable', 'escalating', 'de-escalating']) },
  ];
  const conflict = getRandomItem(conflicts);
  return {
    ...conflict,
    updatedAt: new Date().toISOString(),
    newArticles: Math.floor(Math.random() * 5),
  };
}

function startRealTimeSimulation(io) {
  logger.info('🔴 Real-time simulation engine started');

  // Live event ticker — every 3-5 seconds
  setInterval(() => {
    const event = generateLiveEvent();
    io.emit('live:event', event);
  }, 3000 + Math.random() * 2000);

  // Live stats — every 2 seconds
  setInterval(() => {
    const stats = generateLiveStats();
    io.emit('live:stats', stats);
  }, 2000);

  // Conflict updates — every 8-12 seconds
  setInterval(() => {
    const update = generateConflictUpdate();
    io.emit('live:conflict-update', update);
  }, 8000 + Math.random() * 4000);

  // Breaking alert — every 20-40 seconds
  setInterval(() => {
    const event = generateLiveEvent();
    if (event.severity === 'critical') {
      io.emit('live:breaking', {
        ...event,
        isBreaking: true,
      });
    }
  }, 20000 + Math.random() * 20000);
}

module.exports = { startRealTimeSimulation };
