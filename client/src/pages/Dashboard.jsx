import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiTrendingUp, FiActivity, FiAlertTriangle, FiBell, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { dashboardAPI } from '../services/api';
import './Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler);

const CHART_OPTS = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1e293b', borderColor: '#334155', borderWidth: 1, titleFont: { family: 'Inter' }, bodyFont: { family: 'Inter' } } },
  scales: { x: { grid: { color: 'rgba(148,163,184,0.08)' }, ticks: { color: '#64748b', font: { size: 10 } } }, y: { grid: { color: 'rgba(148,163,184,0.08)' }, ticks: { color: '#64748b', font: { size: 10 } } } },
};

const DEMO = {
  overview: { totalArticles: 1247, articles24h: 89, activeConflicts: 12, activeAlerts: 4 },
  sentimentBreakdown: [{ _id: 'negative', count: 520 }, { _id: 'neutral', count: 430 }, { _id: 'positive', count: 297 }],
  regionBreakdown: [{ _id: 'Middle East', count: 312 }, { _id: 'Europe', count: 287 }, { _id: 'East Asia', count: 198 }, { _id: 'Africa', count: 165 }, { _id: 'South Asia', count: 142 }, { _id: 'Global', count: 143 }],
  categoryBreakdown: [{ _id: 'war', count: 230 }, { _id: 'diplomacy', count: 185 }, { _id: 'military', count: 170 }, { _id: 'sanctions', count: 140 }, { _id: 'humanitarian', count: 120 }, { _id: 'nuclear', count: 95 }, { _id: 'cyber', count: 80 }, { _id: 'territorial', count: 75 }],
  trendData: Array.from({ length: 14 }, (_, i) => ({ _id: `2026-04-${String(22 + i).padStart(2, '0')}`, count: Math.floor(Math.random() * 40 + 30), avgSentiment: (Math.random() - 0.5) * 0.8 })),
  topConflicts: [
    { name: 'Russia-Ukraine War', severity: 10, status: 'active', region: 'Europe', countries: ['Russia', 'Ukraine'] },
    { name: 'Israel-Palestine Conflict', severity: 10, status: 'active', region: 'Middle East', countries: ['Israel', 'Palestine'] },
    { name: 'Sudan Civil War', severity: 9, status: 'active', region: 'Africa', countries: ['Sudan'] },
    { name: 'Taiwan Strait Tensions', severity: 8, status: 'escalating', region: 'East Asia', countries: ['China', 'Taiwan'] },
    { name: 'North Korea Nuclear Threat', severity: 8, status: 'active', region: 'East Asia', countries: ['North Korea'] },
  ],
};

export default function Dashboard() {
  const [data, setData] = useState(DEMO);

  useEffect(() => {
    dashboardAPI.getStats().then(r => { if (r.data?.data) setData(r.data.data); }).catch(() => {});
  }, []);

  const { overview: ov } = data;

  const regionChart = {
    labels: data.regionBreakdown.map(r => r._id),
    datasets: [{ data: data.regionBreakdown.map(r => r.count), backgroundColor: ['#ef4444', '#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#06b6d4'], borderWidth: 0, borderRadius: 4 }],
  };

  const sentimentChart = {
    labels: ['Negative', 'Neutral', 'Positive'],
    datasets: [{ data: data.sentimentBreakdown.map(s => s.count), backgroundColor: ['#ef4444', '#64748b', '#10b981'], borderWidth: 0, cutout: '70%' }],
  };

  const trendChart = {
    labels: data.trendData.map(t => t._id.slice(5)),
    datasets: [{
      label: 'Articles', data: data.trendData.map(t => t.count),
      borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.1)',
      fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: '#3b82f6',
    }],
  };

  const catChart = {
    labels: data.categoryBreakdown.map(c => c._id),
    datasets: [{ data: data.categoryBreakdown.map(c => c.count), backgroundColor: '#3b82f6', borderRadius: 6, barThickness: 20 }],
  };

  return (
    <div className="dashboard-page page-container">
      <h1 className="page-title">Intelligence Dashboard</h1>
      <p className="page-subtitle">Global situational awareness at a glance</p>

      <div className="stats-row">
        {[
          { label: 'Total Articles', value: ov.totalArticles, icon: FiTrendingUp, color: 'blue', change: '+12%' },
          { label: 'Last 24h', value: ov.articles24h, icon: FiActivity, color: 'amber', change: '+8%' },
          { label: 'Active Conflicts', value: ov.activeConflicts, icon: FiAlertTriangle, color: 'red', change: '+2' },
          { label: 'Live Alerts', value: ov.activeAlerts, icon: FiBell, color: 'purple', change: 'New' },
        ].map((s, i) => (
          <div key={i} className="stat-overview-card glass-card">
            <div className="stat-ov-header">
              <div className={`stat-ov-icon ${s.color}`}><s.icon size={18} /></div>
              <span className="stat-ov-change"><FiArrowUp size={12} /> {s.change}</span>
            </div>
            <div className="stat-ov-value">{s.value.toLocaleString()}</div>
            <div className="stat-ov-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="chart-card glass-card span-2">
          <h3>Article Trend <span className="chart-period">Last 14 Days</span></h3>
          <div className="chart-container"><Line data={trendChart} options={{ ...CHART_OPTS, plugins: { ...CHART_OPTS.plugins, legend: { display: false } } }} /></div>
        </div>
        <div className="chart-card glass-card">
          <h3>Sentiment Distribution</h3>
          <div className="chart-container donut"><Doughnut data={sentimentChart} options={{ ...CHART_OPTS, scales: {}, plugins: { ...CHART_OPTS.plugins } }} /></div>
          <div className="sentiment-legend">
            {[{ l: 'Negative', c: '#ef4444' }, { l: 'Neutral', c: '#64748b' }, { l: 'Positive', c: '#10b981' }].map(s => (
              <span key={s.l}><span className="legend-dot" style={{ background: s.c }} />{s.l}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="chart-card glass-card">
          <h3>Coverage by Region</h3>
          <div className="chart-container"><Bar data={regionChart} options={{ ...CHART_OPTS, indexAxis: 'y' }} /></div>
        </div>
        <div className="chart-card glass-card">
          <h3>Category Breakdown</h3>
          <div className="chart-container"><Bar data={catChart} options={CHART_OPTS} /></div>
        </div>
        <div className="chart-card glass-card conflicts-list-card">
          <h3>Top Threats</h3>
          <div className="top-conflicts">
            {data.topConflicts.map((c, i) => (
              <div key={i} className="top-conflict-item">
                <div className="tc-rank">{i + 1}</div>
                <div className="tc-info">
                  <div className="tc-name">{c.name}</div>
                  <div className="tc-meta">{c.region} · {c.countries.join(', ')}</div>
                </div>
                <div className="tc-right">
                  <span className={`badge badge-${c.status === 'escalating' ? 'red' : c.severity >= 9 ? 'amber' : 'blue'}`}>{c.status}</span>
                  <div className="severity-bar" style={{ width: 60 }}>
                    <div className="severity-bar-fill" style={{ width: `${c.severity * 10}%`, background: c.severity >= 9 ? '#ef4444' : c.severity >= 7 ? '#f59e0b' : '#3b82f6' }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link to="/conflicts" className="view-all-link">View all conflicts →</Link>
        </div>
      </div>
    </div>
  );
}
