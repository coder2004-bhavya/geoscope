const mongoose = require('mongoose');
const logger = require('../utils/logger');

let mongod = null;

const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;

    // If no external MongoDB configured, use in-memory server
    if (!uri || uri === 'mongodb://localhost:27017/geoscope') {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      logger.info('No external MongoDB configured — starting in-memory MongoDB...');
      mongod = await MongoMemoryServer.create();
      uri = mongod.getUri();
      logger.info(`In-memory MongoDB started at: ${uri}`);
    }

    const conn = await mongoose.connect(uri);
    logger.info(`MongoDB Connected: ${conn.connection.host}`);

    // Auto-seed if in-memory (data is lost on restart)
    if (mongod) {
      logger.info('In-memory mode: auto-seeding demo data...');
      await seedDemoData();
    }
  } catch (error) {
    logger.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// Inline seed for in-memory mode
async function seedDemoData() {
  const Article = require('../models/Article');
  const Conflict = require('../models/Conflict');
  const Alert = require('../models/Alert');
  const User = require('../models/User');

  const conflicts = [
    { name:'Russia-Ukraine War', description:'Full-scale invasion of Ukraine by Russia beginning Feb 2022', countries:['Russia','Ukraine'], region:'Europe', type:'war', status:'active', severity:10, casualties:'500,000+', startDate:new Date('2022-02-24'), coordinates:{lat:48.37,lng:31.16}, summary:'Largest armed conflict in Europe since WWII.', timeline:[{date:new Date('2022-02-24'),event:'Russia launches full-scale invasion',severity:10}] },
    { name:'Israel-Palestine Conflict', description:'Ongoing conflict in Gaza following Oct 7 attacks', countries:['Israel','Palestine'], region:'Middle East', type:'war', status:'active', severity:10, casualties:'40,000+', startDate:new Date('2023-10-07'), coordinates:{lat:31.35,lng:34.30}, summary:'Major military operations in Gaza.' },
    { name:'Sudan Civil War', description:'Civil war between SAF and RSF', countries:['Sudan'], region:'Africa', type:'civil-war', status:'active', severity:9, casualties:'150,000+', startDate:new Date('2023-04-15'), coordinates:{lat:15.50,lng:32.53}, summary:'One of the worlds worst humanitarian crises.' },
    { name:'Taiwan Strait Tensions', description:'Rising tensions over Taiwan sovereignty', countries:['China','Taiwan','United States'], region:'East Asia', type:'cold-conflict', status:'escalating', severity:8, startDate:new Date('2022-08-01'), coordinates:{lat:23.69,lng:120.96}, summary:'Military posturing over Taiwan status.' },
    { name:'Myanmar Civil War', description:'Armed resistance against military junta', countries:['Myanmar'], region:'Southeast Asia', type:'civil-war', status:'active', severity:8, casualties:'50,000+', startDate:new Date('2021-02-01'), coordinates:{lat:19.76,lng:96.07}, summary:'Widespread resistance against Tatmadaw.' },
    { name:'Yemen Conflict', description:'Multi-sided civil war with Houthi forces', countries:['Yemen','Saudi Arabia','Iran'], region:'Middle East', type:'proxy-war', status:'active', severity:8, casualties:'377,000+', startDate:new Date('2014-09-16'), coordinates:{lat:15.55,lng:48.51}, summary:'Complex proxy conflict.' },
    { name:'India-Pakistan Tensions', description:'Recurring tensions along the LoC', countries:['India','Pakistan'], region:'South Asia', type:'territorial-dispute', status:'active', severity:7, startDate:new Date('1947-08-15'), coordinates:{lat:34.08,lng:74.79}, summary:'Nuclear-armed neighbors with periodic escalation.' },
    { name:'North Korea Nuclear Threat', description:'Nuclear weapons and missile development', countries:['North Korea','South Korea','United States','Japan'], region:'East Asia', type:'cold-conflict', status:'active', severity:8, startDate:new Date('2006-10-09'), coordinates:{lat:39.03,lng:125.75}, summary:'Continued ICBM development threatening stability.' },
    { name:'South China Sea Disputes', description:'Territorial disputes in the South China Sea', countries:['China','Philippines','Vietnam','Malaysia','Taiwan'], region:'Southeast Asia', type:'territorial-dispute', status:'escalating', severity:7, startDate:new Date('2009-01-01'), coordinates:{lat:12.0,lng:114.0}, summary:'China claims most of the sea.' },
    { name:'Iran Nuclear Standoff', description:'Tensions over Irans nuclear program', countries:['Iran','United States','Israel'], region:'Middle East', type:'cold-conflict', status:'escalating', severity:8, startDate:new Date('2018-05-08'), coordinates:{lat:32.42,lng:53.68}, summary:'Collapsed JCPOA, enrichment escalation.' },
    { name:'Sahel Insurgency', description:'Jihadist conflicts across the Sahel', countries:['Mali','Niger','Burkina Faso','Chad'], region:'Africa', type:'insurgency', status:'active', severity:7, startDate:new Date('2012-01-16'), coordinates:{lat:14.0,lng:0.0}, summary:'Multiple armed groups competing for territory.' },
  ];

  const savedConflicts = await Conflict.insertMany(conflicts);

  const articles = [
    { title:'NATO Allies Pledge Additional Military Aid to Ukraine', description:'At an emergency summit, NATO members committed $50B in new military assistance.', source:'Reuters', sourceUrl:'https://example.com/1', category:'military', region:'Europe', sentiment:{score:-0.3,label:'negative'}, publishedAt:new Date('2026-05-01'), imageUrl:'https://picsum.photos/seed/1/800/400', views:1243 },
    { title:'Gaza Ceasefire Talks Resume in Cairo', description:'Egyptian mediators bring representatives back to the table.', source:'Al Jazeera', sourceUrl:'https://example.com/2', category:'diplomacy', region:'Middle East', sentiment:{score:0.2,label:'positive'}, publishedAt:new Date('2026-05-02'), imageUrl:'https://picsum.photos/seed/2/800/400', views:892 },
    { title:'China Conducts Largest Military Drills Near Taiwan', description:'PLA executes unprecedented exercises encircling Taiwan.', source:'BBC News', sourceUrl:'https://example.com/3', category:'military', region:'East Asia', sentiment:{score:-0.7,label:'negative'}, publishedAt:new Date('2026-05-03'), imageUrl:'https://picsum.photos/seed/3/800/400', views:2100 },
    { title:'Sudan Humanitarian Crisis Deepens', description:'UN reports 25 million people in need of aid.', source:'UN News', sourceUrl:'https://example.com/4', category:'humanitarian', region:'Africa', sentiment:{score:-0.8,label:'negative'}, publishedAt:new Date('2026-05-01'), imageUrl:'https://picsum.photos/seed/4/800/400', views:756 },
    { title:'US Imposes New Sanctions on Iranian Drone Program', description:'Treasury targets 15 entities linked to military drones.', source:'Washington Post', sourceUrl:'https://example.com/5', category:'sanctions', region:'Middle East', sentiment:{score:-0.4,label:'negative'}, publishedAt:new Date('2026-05-04'), imageUrl:'https://picsum.photos/seed/5/800/400', views:1567 },
    { title:'India-Pakistan Tensions Rise After Border Incident', description:'Both nations recall ambassadors after LoC fire exchange.', source:'Times of India', sourceUrl:'https://example.com/6', category:'territorial', region:'South Asia', sentiment:{score:-0.6,label:'negative'}, publishedAt:new Date('2026-05-03'), imageUrl:'https://picsum.photos/seed/6/800/400', views:3200 },
    { title:'North Korea Tests New Hypersonic Missile', description:'Pyongyang fires advanced missile, prompting UN sessions.', source:'NHK World', sourceUrl:'https://example.com/7', category:'nuclear', region:'East Asia', sentiment:{score:-0.9,label:'negative'}, publishedAt:new Date('2026-05-02'), imageUrl:'https://picsum.photos/seed/7/800/400', views:4120 },
    { title:'EU Announces Major Cybersecurity Defense Initiative', description:'10B euro cyber shield to protect critical infrastructure.', source:'Euronews', sourceUrl:'https://example.com/8', category:'cyber', region:'Europe', sentiment:{score:0.3,label:'positive'}, publishedAt:new Date('2026-05-04'), imageUrl:'https://picsum.photos/seed/8/800/400', views:988 },
    { title:'Philippines Deploys Navy to Disputed Reef', description:'Manila sends warships after Chinese coast guard incidents.', source:'SCMP', sourceUrl:'https://example.com/9', category:'territorial', region:'Southeast Asia', sentiment:{score:-0.5,label:'negative'}, publishedAt:new Date('2026-05-05'), imageUrl:'https://picsum.photos/seed/9/800/400', views:1340 },
    { title:'Historic Climate-Security Resolution at UN', description:'General Assembly adopts first-ever climate-security resolution.', source:'UN News', sourceUrl:'https://example.com/10', category:'diplomacy', region:'Global', sentiment:{score:0.6,label:'positive'}, publishedAt:new Date('2026-05-05'), imageUrl:'https://picsum.photos/seed/10/800/400', views:445 },
    { title:'Russia and China Sign Expanded Military Pact', description:'Moscow and Beijing deepen defense ties.', source:'RT', sourceUrl:'https://example.com/11', category:'alliance', region:'Global', sentiment:{score:-0.1,label:'neutral'}, publishedAt:new Date('2026-05-03'), imageUrl:'https://picsum.photos/seed/11/800/400', views:2890 },
    { title:'Yemen Houthi Drones Strike Saudi Oil Infrastructure', description:'Multiple attacks disrupt global oil supply.', source:'Bloomberg', sourceUrl:'https://example.com/12', category:'war', region:'Middle East', sentiment:{score:-0.8,label:'negative'}, publishedAt:new Date('2026-05-02'), imageUrl:'https://picsum.photos/seed/12/800/400', views:3450 },
    { title:'Global Arms Trade Reaches Record $120 Billion', description:'SIPRI report shows unprecedented weapons transfers.', source:'SIPRI', sourceUrl:'https://example.com/13', category:'trade', region:'Global', sentiment:{score:-0.3,label:'negative'}, publishedAt:new Date('2026-05-05'), imageUrl:'https://picsum.photos/seed/13/800/400', views:1120 },
    { title:'Myanmar Resistance Captures Key Stronghold', description:'Combined forces take strategic town in Shan State.', source:'The Irrawaddy', sourceUrl:'https://example.com/14', category:'war', region:'Southeast Asia', sentiment:{score:-0.2,label:'negative'}, publishedAt:new Date('2026-05-04'), imageUrl:'https://picsum.photos/seed/14/800/400', views:760 },
    { title:'Mali Military Junta Expels French Peacekeepers', description:'Remaining French troops ordered to leave within 30 days.', source:'France 24', sourceUrl:'https://example.com/15', category:'military', region:'Africa', sentiment:{score:-0.4,label:'negative'}, publishedAt:new Date('2026-05-01'), imageUrl:'https://picsum.photos/seed/15/800/400', views:530 },
  ];

  const articlesWithConflicts = articles.map((a, i) => ({
    ...a,
    relatedConflict: savedConflicts[i % savedConflicts.length]._id,
  }));
  await Article.insertMany(articlesWithConflicts);

  await Alert.insertMany([
    { title:'BREAKING: Major Escalation in Taiwan Strait', message:'China deploys carrier strike group near Taiwan. US Seventh Fleet on alert.', severity:'critical', region:'East Asia' },
    { title:'Kashmir Border Incident', message:'Exchange of fire along LoC. Both nations on high alert.', severity:'warning', region:'South Asia' },
    { title:'UN Emergency Session on Sudan', message:'Emergency session to address Darfur humanitarian crisis.', severity:'info', region:'Africa' },
    { title:'Cyber Attack on European Power Grid', message:'Coordinated attack disrupts power in Baltic states.', severity:'critical', region:'Europe' },
  ]);

  const existing = await User.findOne({ email: 'admin@geoscope.io' });
  if (!existing) {
    await User.create({ name:'Admin', email:'admin@geoscope.io', password:'admin123', role:'admin' });
  }

  logger.info('Demo data seeded: 11 conflicts, 15 articles, 4 alerts, 1 admin user');
}

const getMongoD = () => mongod;

module.exports = connectDB;
module.exports.getMongoD = getMongoD;
