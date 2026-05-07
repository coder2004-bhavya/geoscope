import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiFilter, FiClock, FiExternalLink, FiBookmark, FiTrendingDown, FiTrendingUp, FiMinus } from 'react-icons/fi';
import { newsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Feed.css';

const REGIONS = ['all','Middle East','Europe','East Asia','South Asia','Africa','Southeast Asia','North America','South America','Global'];
const CATEGORIES = ['all','war','diplomacy','sanctions','terrorism','cyber','military','nuclear','humanitarian','trade','election','territorial'];
const SENTIMENTS = ['all','negative','neutral','positive'];

const DEMO_ARTICLES = [
  { _id:'1', title:'NATO Allies Pledge Additional Military Aid to Ukraine', description:'At an emergency summit, NATO members committed $50B in new military assistance packages for Ukraine.', source:'Reuters', region:'Europe', category:'military', sentiment:{score:-0.3,label:'negative'}, publishedAt:'2026-05-01T10:00:00Z', imageUrl:'https://picsum.photos/seed/1/800/400', views:1243 },
  { _id:'2', title:'Gaza Ceasefire Talks Resume in Cairo', description:'Egyptian mediators bring Israeli and Palestinian representatives back to the negotiating table.', source:'Al Jazeera', region:'Middle East', category:'diplomacy', sentiment:{score:0.2,label:'positive'}, publishedAt:'2026-05-02T14:00:00Z', imageUrl:'https://picsum.photos/seed/2/800/400', views:892 },
  { _id:'3', title:'China Conducts Largest Military Drills Near Taiwan', description:'PLA Navy and Air Force execute unprecedented exercises encircling Taiwan.', source:'BBC News', region:'East Asia', category:'military', sentiment:{score:-0.7,label:'negative'}, publishedAt:'2026-05-03T08:00:00Z', imageUrl:'https://picsum.photos/seed/3/800/400', views:2100 },
  { _id:'4', title:'Sudan Humanitarian Crisis Deepens', description:'UN agencies report 25 million people in need of aid as fighting intensifies.', source:'UN News', region:'Africa', category:'humanitarian', sentiment:{score:-0.8,label:'negative'}, publishedAt:'2026-05-01T16:00:00Z', imageUrl:'https://picsum.photos/seed/4/800/400', views:756 },
  { _id:'5', title:'US Imposes New Sanctions on Iranian Drone Program', description:'Treasury Department targets 15 entities linked to military drone production.', source:'Washington Post', region:'Middle East', category:'sanctions', sentiment:{score:-0.4,label:'negative'}, publishedAt:'2026-05-04T09:00:00Z', imageUrl:'https://picsum.photos/seed/5/800/400', views:1567 },
  { _id:'6', title:'India-Pakistan Tensions Rise After Border Incident', description:'Both nations recall ambassadors following a deadly exchange of fire along the LoC.', source:'Times of India', region:'South Asia', category:'territorial', sentiment:{score:-0.6,label:'negative'}, publishedAt:'2026-05-03T12:00:00Z', imageUrl:'https://picsum.photos/seed/6/800/400', views:3200 },
  { _id:'7', title:'Historic Climate-Security Resolution at UN', description:'General Assembly adopts first-ever resolution linking climate change to peace and security.', source:'UN News', region:'Global', category:'diplomacy', sentiment:{score:0.6,label:'positive'}, publishedAt:'2026-05-05T11:00:00Z', imageUrl:'https://picsum.photos/seed/7/800/400', views:445 },
  { _id:'8', title:'North Korea Tests New Hypersonic Missile', description:'Pyongyang fires its most advanced missile yet, prompting emergency UN sessions.', source:'NHK World', region:'East Asia', category:'nuclear', sentiment:{score:-0.9,label:'negative'}, publishedAt:'2026-05-02T06:00:00Z', imageUrl:'https://picsum.photos/seed/8/800/400', views:4120 },
];

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function Feed() {
  const [articles, setArticles] = useState(DEMO_ARTICLES);
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({ region: searchParams.get('region') || 'all', category: 'all', sentiment: 'all' });
  const [showFilters, setShowFilters] = useState(false);
  const { isAuth } = useAuth();

  useEffect(() => {
    const params = {};
    if (filters.region !== 'all') params.region = filters.region;
    if (filters.category !== 'all') params.category = filters.category;
    if (filters.sentiment !== 'all') params.sentiment = filters.sentiment;
    newsAPI.getArticles(params).then(r => { if (r.data?.data?.length) setArticles(r.data.data); }).catch(() => {});
  }, [filters]);

  const filtered = articles.filter(a => {
    if (filters.region !== 'all' && a.region !== filters.region) return false;
    if (filters.category !== 'all' && a.category !== filters.category) return false;
    if (filters.sentiment !== 'all' && a.sentiment?.label !== filters.sentiment) return false;
    return true;
  });

  return (
    <div className="feed-page page-container">
      <div className="feed-header">
        <div>
          <h1 className="page-title">Live Intelligence Feed</h1>
          <p className="page-subtitle">{filtered.length} articles matching filters</p>
        </div>
        <button className="btn btn-ghost" onClick={() => setShowFilters(!showFilters)}>
          <FiFilter size={16} /> Filters
        </button>
      </div>

      {showFilters && (
        <div className="filter-bar glass-card fade-in">
          <div className="filter-group">
            <label>Region</label>
            <select className="input" value={filters.region} onChange={e => setFilters({ ...filters, region: e.target.value })}>
              {REGIONS.map(r => <option key={r} value={r}>{r === 'all' ? 'All Regions' : r}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>Category</label>
            <select className="input" value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c === 'all' ? 'All Categories' : c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>Sentiment</label>
            <select className="input" value={filters.sentiment} onChange={e => setFilters({ ...filters, sentiment: e.target.value })}>
              {SENTIMENTS.map(s => <option key={s} value={s}>{s === 'all' ? 'All Sentiments' : s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>
        </div>
      )}

      <div className="articles-grid">
        {filtered.map((a, i) => (
          <article key={a._id} className="news-card glass-card fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="news-card-img" style={{ backgroundImage: `url(${a.imageUrl || `https://picsum.photos/seed/${i}/800/400`})` }}>
              <div className="news-card-overlay">
                <span className={`badge badge-${a.category === 'war' || a.category === 'terrorism' ? 'red' : a.category === 'diplomacy' ? 'green' : a.category === 'sanctions' ? 'amber' : 'blue'}`}>{a.category}</span>
              </div>
            </div>
            <div className="news-card-body">
              <div className="news-card-meta">
                <span className="news-source">{a.source}</span>
                <span className="news-time"><FiClock size={12} /> {timeAgo(a.publishedAt)}</span>
              </div>
              <h3 className="news-card-title">{a.title}</h3>
              <p className="news-card-desc">{a.description}</p>
              <div className="news-card-footer">
                <div className="news-tags">
                  <span className="badge badge-purple">{a.region}</span>
                  <span className={`sentiment-badge ${a.sentiment?.label}`}>
                    {a.sentiment?.label === 'negative' ? <FiTrendingDown size={12} /> : a.sentiment?.label === 'positive' ? <FiTrendingUp size={12} /> : <FiMinus size={12} />}
                    {a.sentiment?.label}
                  </span>
                </div>
                <div className="news-actions">
                  <span className="news-views">{a.views?.toLocaleString()} views</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
