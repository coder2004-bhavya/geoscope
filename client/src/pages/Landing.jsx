import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiGlobe, FiAlertTriangle, FiTrendingUp, FiActivity, FiArrowRight, FiZap } from 'react-icons/fi';
import { dashboardAPI } from '../services/api';
import './Landing.css';

const DEMO_STATS = { totalArticles: 1247, articles24h: 89, activeConflicts: 12, activeAlerts: 4 };

export default function Landing() {
  const [stats, setStats] = useState(DEMO_STATS);

  useEffect(() => {
    dashboardAPI.getStats().then(r => {
      if (r.data?.data?.overview) setStats(r.data.data.overview);
    }).catch(() => {});
  }, []);

  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="hero-glow hero-glow-3" />

        <div className="hero-content fade-in">
          <div className="hero-badge">
            <FiZap size={12} />
            <span>Real-Time Geopolitical Intelligence</span>
          </div>
          <h1 className="hero-title">
            Track Global <span className="gradient-text">Tensions</span> &<br />
            <span className="gradient-text-red">Conflicts</span> in Real-Time
          </h1>
          <p className="hero-desc">
            AI-powered analysis of wars, sanctions, diplomacy, and geopolitical shifts across every region.
            Stay informed with live feeds, interactive maps, and ML-driven insights.
          </p>
          <div className="hero-actions">
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              <FiActivity size={18} /> Open Dashboard
            </Link>
            <Link to="/map" className="btn btn-ghost btn-lg">
              <FiGlobe size={18} /> Explore Map
            </Link>
          </div>
        </div>

        <div className="hero-stats fade-in">
          <div className="stat-card">
            <div className="stat-icon blue"><FiTrendingUp size={20} /></div>
            <div className="stat-value"><AnimatedCounter target={stats.totalArticles} /></div>
            <div className="stat-label">Articles Tracked</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon amber"><FiActivity size={20} /></div>
            <div className="stat-value"><AnimatedCounter target={stats.articles24h} /></div>
            <div className="stat-label">Last 24 Hours</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon red"><FiAlertTriangle size={20} /></div>
            <div className="stat-value"><AnimatedCounter target={stats.activeConflicts} /></div>
            <div className="stat-label">Active Conflicts</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple"><FiZap size={20} /></div>
            <div className="stat-value"><AnimatedCounter target={stats.activeAlerts} /></div>
            <div className="stat-label">Live Alerts</div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">Intelligence <span className="gradient-text">Capabilities</span></h2>
        <div className="features-grid">
          {[
            { icon: FiGlobe, title: 'Interactive World Map', desc: 'Visualize conflict hotspots with severity-coded markers across every continent.', color: 'blue' },
            { icon: FiActivity, title: 'Live News Feed', desc: 'Real-time aggregation from 80,000+ sources with AI-powered categorization.', color: 'emerald' },
            { icon: FiAlertTriangle, title: 'Conflict Tracker', desc: 'Monitor active wars, insurgencies, and territorial disputes with timeline data.', color: 'red' },
            { icon: FiTrendingUp, title: 'ML Sentiment Analysis', desc: 'Deep learning models analyze tone, stance, and escalation signals in news.', color: 'purple' },
            { icon: FiZap, title: 'Breaking Alerts', desc: 'Instant WebSocket notifications for critical geopolitical developments.', color: 'amber' },
            { icon: FiArrowRight, title: 'Analytics Dashboard', desc: 'Charts, heatmaps, and trend analysis for data-driven geopolitical insights.', color: 'cyan' },
          ].map((f, i) => (
            <div key={i} className={`feature-card glass-card`} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={`feature-icon ${f.color}`}><f.icon size={24} /></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-card glass-card">
          <h2>Ready to Monitor the World?</h2>
          <p>Create a free account to access bookmarks, personalized alerts, and regional subscriptions.</p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Get Started Free <FiArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}

function AnimatedCounter({ target }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const dur = 1500;
    const steps = 40;
    const inc = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += inc;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, dur / steps);
    return () => clearInterval(timer);
  }, [target]);
  return <>{count.toLocaleString()}</>;
}
