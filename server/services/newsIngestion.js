const axios = require('axios');
const Article = require('../models/Article');
const logger = require('../utils/logger');

const REGION_KEYWORDS = {
  'Middle East': ['israel','palestine','iran','iraq','syria','yemen','saudi','lebanon','gaza','hamas','hezbollah','tehran'],
  'Europe': ['ukraine','russia','nato','eu','europe','france','germany','uk','britain','poland','moscow','kyiv','kremlin'],
  'East Asia': ['china','taiwan','japan','korea','beijing','pyongyang','south china sea','xi jinping'],
  'South Asia': ['india','pakistan','kashmir','bangladesh','sri lanka','afghanistan','delhi','islamabad'],
  'Southeast Asia': ['myanmar','philippines','vietnam','indonesia','asean'],
  'Africa': ['sudan','ethiopia','congo','nigeria','somalia','sahel','libya','mali','niger'],
  'North America': ['united states','usa','america','canada','mexico','washington','pentagon'],
  'South America': ['venezuela','brazil','colombia','argentina'],
  'Central Asia': ['kazakhstan','uzbekistan','turkmenistan','tajikistan','kyrgyzstan'],
  'Oceania': ['australia','new zealand','pacific islands'],
};

const CATEGORY_KEYWORDS = {
  war: ['war','battle','combat','invasion','offensive','airstrike','bombing','troops'],
  diplomacy: ['diplomatic','diplomacy','summit','negotiations','peace talks','ceasefire','treaty'],
  sanctions: ['sanction','embargo','tariff','trade ban','economic pressure'],
  terrorism: ['terrorist','terrorism','militant','extremist','isis','al-qaeda'],
  cyber: ['cyber','hack','cybersecurity','data breach','ransomware'],
  trade: ['trade war','trade deal','economic','export','import'],
  military: ['military','defense','weapon','missile','navy','air force','deployment'],
  nuclear: ['nuclear','uranium','enrichment','warhead','nonproliferation'],
  humanitarian: ['humanitarian','refugee','displacement','aid','famine'],
  election: ['election','vote','ballot','campaign','coup','regime'],
  territorial: ['territory','border','disputed','annex','sovereignty','occupation'],
  alliance: ['alliance','partnership','coalition','pact','cooperation'],
};

function detectRegion(text) {
  const lower = text.toLowerCase();
  for (const [region, keywords] of Object.entries(REGION_KEYWORDS)) {
    if (keywords.some(kw => lower.includes(kw))) return region;
  }
  return 'Global';
}

function detectCategory(text) {
  const lower = text.toLowerCase();
  let best = 'other', max = 0;
  for (const [cat, kws] of Object.entries(CATEGORY_KEYWORDS)) {
    const score = kws.filter(kw => lower.includes(kw)).length;
    if (score > max) { max = score; best = cat; }
  }
  return best;
}

function simpleSentiment(text) {
  const lower = text.toLowerCase();
  const neg = ['war','attack','kill','dead','destroy','crisis','threat','bomb','terror','violence','conflict','casualties','sanctions','tension','hostile','escalat','invasion'];
  const pos = ['peace','ceasefire','agreement','cooperation','treaty','aid','relief','diplomacy','resolved','de-escalat','humanitarian','rebuild','negotiate','stability'];
  const n = neg.filter(w => lower.includes(w)).length;
  const p = pos.filter(w => lower.includes(w)).length;
  if (n > p) return { score: -(n / (n + p + 1)), label: 'negative' };
  if (p > n) return { score: p / (n + p + 1), label: 'positive' };
  return { score: 0, label: 'neutral' };
}

async function mlAnalyze(text) {
  try {
    const mlUrl = process.env.ML_SERVICE_URL || 'http://localhost:5001';
    const res = await axios.post(`${mlUrl}/analyze/sentiment`, { text }, { timeout: 5000 });
    return res.data;
  } catch { return simpleSentiment(text); }
}

async function fetchFromNewsData(apiKey) {
  try {
    const res = await axios.get('https://newsdata.io/api/1/news', {
      params: { apikey: apiKey, q: 'geopolitics OR war OR conflict OR sanctions', language: 'en', category: 'politics,world' },
      timeout: 10000,
    });
    return (res.data?.results || []).map(i => ({
      title: i.title || '', description: i.description || '', content: i.content || i.description || '',
      source: i.source_id || 'NewsData', sourceUrl: i.link || '', imageUrl: i.image_url || '',
      author: i.creator?.[0] || 'Unknown', publishedAt: i.pubDate ? new Date(i.pubDate) : new Date(),
    }));
  } catch (e) { logger.error(`NewsData error: ${e.message}`); return []; }
}

async function fetchFromCurrents(apiKey) {
  try {
    const res = await axios.get('https://api.currentsapi.services/v1/search', {
      params: { apiKey, keywords: 'geopolitics conflict war military', language: 'en' },
      timeout: 10000,
    });
    return (res.data?.news || []).map(i => ({
      title: i.title || '', description: i.description || '', content: i.description || '',
      source: i.author || 'Currents', sourceUrl: i.url || '', imageUrl: i.image || '',
      author: i.author || 'Unknown', publishedAt: i.published ? new Date(i.published) : new Date(),
    }));
  } catch (e) { logger.error(`Currents error: ${e.message}`); return []; }
}

async function ingestNews() {
  logger.info('Starting news ingestion...');
  let raw = [];
  if (process.env.NEWSDATA_API_KEY) raw = raw.concat(await fetchFromNewsData(process.env.NEWSDATA_API_KEY));
  if (process.env.CURRENTS_API_KEY) raw = raw.concat(await fetchFromCurrents(process.env.CURRENTS_API_KEY));

  let saved = 0;
  for (const r of raw) {
    try {
      if (await Article.findOne({ sourceUrl: r.sourceUrl })) continue;
      const txt = `${r.title} ${r.description}`;
      await Article.create({ ...r, region: detectRegion(txt), category: detectCategory(txt), sentiment: await mlAnalyze(txt), tags: [detectRegion(txt), detectCategory(txt)] });
      saved++;
    } catch (e) { if (e.code !== 11000) logger.error(`Save error: ${e.message}`); }
  }
  logger.info(`Ingestion complete: ${saved} new articles`);
  return saved;
}

module.exports = { ingestNews, detectRegion, detectCategory, simpleSentiment };
