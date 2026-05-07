require('dotenv').config();
const mongoose = require('mongoose');
const Article = require('./models/Article');
const Conflict = require('./models/Conflict');
const Alert = require('./models/Alert');
const User = require('./models/User');

const conflicts = [
  { name:'Russia-Ukraine War', description:'Full-scale invasion of Ukraine by Russia beginning Feb 2022', countries:['Russia','Ukraine'], region:'Europe', type:'war', status:'active', severity:10, casualties:'500,000+', startDate:new Date('2022-02-24'), coordinates:{lat:48.37,lng:31.16}, summary:'Largest armed conflict in Europe since WWII.', timeline:[{date:new Date('2022-02-24'),event:'Russia launches full-scale invasion',severity:10},{date:new Date('2023-06-06'),event:'Ukraine counter-offensive begins',severity:9},{date:new Date('2024-08-06'),event:'Ukraine enters Kursk region',severity:9}] },
  { name:'Israel-Palestine Conflict', description:'Ongoing conflict in Gaza following Oct 7 attacks', countries:['Israel','Palestine'], region:'Middle East', type:'war', status:'active', severity:10, casualties:'40,000+', startDate:new Date('2023-10-07'), coordinates:{lat:31.35,lng:34.30}, summary:'Escalation following Hamas attack, leading to major military operations in Gaza.' },
  { name:'Sudan Civil War', description:'Civil war between SAF and RSF paramilitary forces', countries:['Sudan'], region:'Africa', type:'civil-war', status:'active', severity:9, casualties:'150,000+', startDate:new Date('2023-04-15'), coordinates:{lat:15.50,lng:32.53}, summary:'Power struggle creating one of the worlds worst humanitarian crises.' },
  { name:'Taiwan Strait Tensions', description:'Rising tensions over Taiwan sovereignty', countries:['China','Taiwan','United States'], region:'East Asia', type:'cold-conflict', status:'escalating', severity:8, startDate:new Date('2022-08-01'), coordinates:{lat:23.69,lng:120.96}, summary:'Military posturing and diplomatic standoffs over Taiwan status.' },
  { name:'Myanmar Civil War', description:'Armed resistance against military junta since 2021 coup', countries:['Myanmar'], region:'Southeast Asia', type:'civil-war', status:'active', severity:8, casualties:'50,000+', startDate:new Date('2021-02-01'), coordinates:{lat:19.76,lng:96.07}, summary:'Widespread armed resistance against the Tatmadaw military government.' },
  { name:'Yemen Conflict', description:'Multi-sided civil war involving Houthi forces', countries:['Yemen','Saudi Arabia','Iran'], region:'Middle East', type:'proxy-war', status:'active', severity:8, casualties:'377,000+', startDate:new Date('2014-09-16'), coordinates:{lat:15.55,lng:48.51}, summary:'Complex proxy conflict with major humanitarian consequences.' },
  { name:'Ethiopia-Tigray Aftermath', description:'Post-war tensions and instability in Ethiopia', countries:['Ethiopia','Eritrea'], region:'Africa', type:'cold-conflict', status:'de-escalating', severity:6, startDate:new Date('2020-11-04'), coordinates:{lat:13.49,lng:39.47}, summary:'Ongoing instability despite Pretoria ceasefire agreement.' },
  { name:'India-Pakistan Border Tensions', description:'Recurring tensions along the Line of Control and broader geopolitical rivalry', countries:['India','Pakistan'], region:'South Asia', type:'territorial-dispute', status:'active', severity:7, startDate:new Date('1947-08-15'), coordinates:{lat:34.08,lng:74.79}, summary:'Nuclear-armed neighbors with periodic escalation over Kashmir.' },
  { name:'North Korea Nuclear Threat', description:'Ongoing nuclear weapons and missile development by DPRK', countries:['North Korea','South Korea','United States','Japan'], region:'East Asia', type:'cold-conflict', status:'active', severity:8, startDate:new Date('2006-10-09'), coordinates:{lat:39.03,lng:125.75}, summary:'Continued development of nuclear weapons and ICBMs threatening regional stability.' },
  { name:'South China Sea Disputes', description:'Territorial disputes involving multiple nations in the South China Sea', countries:['China','Philippines','Vietnam','Malaysia','Taiwan'], region:'Southeast Asia', type:'territorial-dispute', status:'escalating', severity:7, startDate:new Date('2009-01-01'), coordinates:{lat:12.0,lng:114.0}, summary:'China claims most of the sea; clashes with Philippines and Vietnam fishing and naval vessels.' },
  { name:'Iran Nuclear Standoff', description:'Tensions over Irans nuclear program and regional influence', countries:['Iran','United States','Israel'], region:'Middle East', type:'cold-conflict', status:'escalating', severity:8, startDate:new Date('2018-05-08'), coordinates:{lat:32.42,lng:53.68}, summary:'Collapsed JCPOA deal, enrichment escalation, and assassination threats.' },
  { name:'Sahel Insurgency', description:'Jihadist and separatist conflicts across the Sahel region', countries:['Mali','Niger','Burkina Faso','Chad'], region:'Africa', type:'insurgency', status:'active', severity:7, startDate:new Date('2012-01-16'), coordinates:{lat:14.0,lng:0.0}, summary:'Multiple armed groups competing for territory amid weak governance and coups.' },
];

const articles = [
  { title:'NATO Allies Pledge Additional Military Aid to Ukraine', description:'At an emergency summit, NATO members committed $50B in new military assistance packages for Ukraine as the war enters its fourth year.', source:'Reuters', sourceUrl:'https://example.com/nato-ukraine-aid-1', category:'military', region:'Europe', sentiment:{score:-0.3,label:'negative'}, publishedAt:new Date('2026-05-01') },
  { title:'Gaza Ceasefire Talks Resume in Cairo', description:'Egyptian mediators bring Israeli and Palestinian representatives back to the negotiating table amid international pressure for a lasting ceasefire.', source:'Al Jazeera', sourceUrl:'https://example.com/gaza-ceasefire-2', category:'diplomacy', region:'Middle East', sentiment:{score:0.2,label:'positive'}, publishedAt:new Date('2026-05-02') },
  { title:'China Conducts Largest Military Drills Near Taiwan', description:'PLA Navy and Air Force execute unprecedented exercises encircling Taiwan, drawing sharp condemnation from Washington and Tokyo.', source:'BBC News', sourceUrl:'https://example.com/china-taiwan-3', category:'military', region:'East Asia', sentiment:{score:-0.7,label:'negative'}, publishedAt:new Date('2026-05-03') },
  { title:'Sudan Humanitarian Crisis Deepens as Fighting Intensifies', description:'UN agencies report 25 million people in need of aid as RSF and SAF clash in Khartoum and Darfur regions.', source:'UN News', sourceUrl:'https://example.com/sudan-crisis-4', category:'humanitarian', region:'Africa', sentiment:{score:-0.8,label:'negative'}, publishedAt:new Date('2026-05-01') },
  { title:'US Imposes New Sanctions on Iranian Drone Program', description:'Treasury Department targets 15 entities linked to Irans military drone production used in regional proxy conflicts.', source:'Washington Post', sourceUrl:'https://example.com/iran-sanctions-5', category:'sanctions', region:'Middle East', sentiment:{score:-0.4,label:'negative'}, publishedAt:new Date('2026-05-04') },
  { title:'India-Pakistan Tensions Rise After Border Incident', description:'Both nations recall ambassadors following a deadly exchange of fire along the Line of Control in Kashmir.', source:'Times of India', sourceUrl:'https://example.com/india-pak-6', category:'territorial', region:'South Asia', sentiment:{score:-0.6,label:'negative'}, publishedAt:new Date('2026-05-03') },
  { title:'North Korea Tests New Hypersonic Missile Over Sea of Japan', description:'Pyongyang fires its most advanced missile yet, prompting emergency sessions at the UN Security Council.', source:'NHK World', sourceUrl:'https://example.com/nkorea-missile-7', category:'nuclear', region:'East Asia', sentiment:{score:-0.9,label:'negative'}, publishedAt:new Date('2026-05-02') },
  { title:'EU Announces Major Cybersecurity Defense Initiative', description:'European Commission unveils a 10B euro cyber shield program to protect critical infrastructure from state-sponsored attacks.', source:'Euronews', sourceUrl:'https://example.com/eu-cyber-8', category:'cyber', region:'Europe', sentiment:{score:0.3,label:'positive'}, publishedAt:new Date('2026-05-04') },
  { title:'Philippines Deploys Navy to Disputed South China Sea Reef', description:'Manila sends warships to Second Thomas Shoal after Chinese coast guard water cannon incidents against Filipino fishermen.', source:'South China Morning Post', sourceUrl:'https://example.com/scs-dispute-9', category:'territorial', region:'Southeast Asia', sentiment:{score:-0.5,label:'negative'}, publishedAt:new Date('2026-05-05') },
  { title:'Mali Military Junta Expels French Peacekeepers', description:'Malian government orders remaining French troops to leave within 30 days, deepening Sahel security vacuum.', source:'France 24', sourceUrl:'https://example.com/mali-france-10', category:'military', region:'Africa', sentiment:{score:-0.4,label:'negative'}, publishedAt:new Date('2026-05-01') },
  { title:'Global Arms Trade Reaches Record $120 Billion', description:'SIPRI annual report shows unprecedented surge in weapons transfers driven by multiple active conflicts worldwide.', source:'SIPRI', sourceUrl:'https://example.com/arms-trade-11', category:'trade', region:'Global', sentiment:{score:-0.3,label:'negative'}, publishedAt:new Date('2026-05-05') },
  { title:'Myanmar Resistance Forces Capture Key Junta Stronghold', description:'Combined ethnic armed organizations and PDF forces take control of strategic town in Shan State.', source:'The Irrawaddy', sourceUrl:'https://example.com/myanmar-12', category:'war', region:'Southeast Asia', sentiment:{score:-0.2,label:'negative'}, publishedAt:new Date('2026-05-04') },
  { title:'Russia and China Sign Expanded Military Cooperation Pact', description:'Moscow and Beijing deepen defense ties with new agreement covering joint exercises, intelligence sharing, and technology transfer.', source:'RT', sourceUrl:'https://example.com/russia-china-13', category:'alliance', region:'Global', sentiment:{score:-0.1,label:'neutral'}, publishedAt:new Date('2026-05-03') },
  { title:'Yemen Houthi Drones Strike Saudi Oil Infrastructure', description:'Multiple drone attacks target Aramco facilities, briefly disrupting global oil supply and pushing prices up 5%.', source:'Bloomberg', sourceUrl:'https://example.com/yemen-drones-14', category:'war', region:'Middle East', sentiment:{score:-0.8,label:'negative'}, publishedAt:new Date('2026-05-02') },
  { title:'Historic Climate-Security Resolution Passed at UN', description:'General Assembly adopts first-ever resolution linking climate change to international peace and security framework.', source:'UN News', sourceUrl:'https://example.com/un-climate-15', category:'diplomacy', region:'Global', sentiment:{score:0.6,label:'positive'}, publishedAt:new Date('2026-05-05') },
];

const alerts = [
  { title:'BREAKING: Major Escalation in Taiwan Strait', message:'China has deployed carrier strike group within 50 nautical miles of Taiwan. US Seventh Fleet on high alert.', severity:'critical', region:'East Asia' },
  { title:'Kashmir Border Incident', message:'Exchange of fire reported along LoC. Both India and Pakistan place border forces on high alert.', severity:'warning', region:'South Asia' },
  { title:'New UN Security Council Session on Sudan', message:'Emergency session called to address worsening humanitarian situation in Darfur.', severity:'info', region:'Africa' },
  { title:'Cyber Attack on European Power Grid', message:'Coordinated attack disrupts power supply in three Baltic states. NATO Article 5 discussions underway.', severity:'critical', region:'Europe' },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/geoscope');
    console.log('Connected to MongoDB');
    
    await Promise.all([Article.deleteMany({}), Conflict.deleteMany({}), Alert.deleteMany({})]);
    console.log('Cleared existing data');

    const savedConflicts = await Conflict.insertMany(conflicts);
    console.log(`Seeded ${savedConflicts.length} conflicts`);

    const articlesWithConflicts = articles.map((a, i) => ({
      ...a,
      relatedConflict: savedConflicts[i % savedConflicts.length]._id,
      imageUrl: `https://picsum.photos/seed/${i+1}/800/400`,
    }));
    const savedArticles = await Article.insertMany(articlesWithConflicts);
    console.log(`Seeded ${savedArticles.length} articles`);

    await Alert.insertMany(alerts);
    console.log(`Seeded ${alerts.length} alerts`);

    // Create demo admin
    const existing = await User.findOne({ email: 'admin@geoscope.io' });
    if (!existing) {
      await User.create({ name:'Admin', email:'admin@geoscope.io', password:'admin123', role:'admin' });
      console.log('Created admin user (admin@geoscope.io / admin123)');
    }

    console.log('Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
