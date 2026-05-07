import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiTarget, FiMapPin, FiCalendar, FiUsers, FiAlertTriangle } from 'react-icons/fi';
import { conflictAPI } from '../services/api';
import './Conflicts.css';

const DEMO = [
  { _id:'1', name:'Russia-Ukraine War', description:'Full-scale invasion of Ukraine by Russia', countries:['Russia','Ukraine'], region:'Europe', type:'war', status:'active', severity:10, casualties:'500,000+', startDate:'2022-02-24' },
  { _id:'2', name:'Israel-Palestine Conflict', description:'Ongoing conflict in Gaza', countries:['Israel','Palestine'], region:'Middle East', type:'war', status:'active', severity:10, casualties:'40,000+', startDate:'2023-10-07' },
  { _id:'3', name:'Sudan Civil War', description:'SAF vs RSF paramilitary forces', countries:['Sudan'], region:'Africa', type:'civil-war', status:'active', severity:9, casualties:'150,000+', startDate:'2023-04-15' },
  { _id:'4', name:'Taiwan Strait Tensions', description:'Rising tensions over sovereignty', countries:['China','Taiwan','United States'], region:'East Asia', type:'cold-conflict', status:'escalating', severity:8, casualties:'N/A', startDate:'2022-08-01' },
  { _id:'5', name:'Myanmar Civil War', description:'Armed resistance against military junta', countries:['Myanmar'], region:'Southeast Asia', type:'civil-war', status:'active', severity:8, casualties:'50,000+', startDate:'2021-02-01' },
  { _id:'6', name:'Yemen Conflict', description:'Multi-sided civil war', countries:['Yemen','Saudi Arabia','Iran'], region:'Middle East', type:'proxy-war', status:'active', severity:8, casualties:'377,000+', startDate:'2014-09-16' },
  { _id:'7', name:'India-Pakistan Tensions', description:'Border tensions and geopolitical rivalry', countries:['India','Pakistan'], region:'South Asia', type:'territorial-dispute', status:'active', severity:7, casualties:'N/A', startDate:'1947-08-15' },
  { _id:'8', name:'North Korea Nuclear Threat', description:'Nuclear weapons and missile development', countries:['North Korea','South Korea','US','Japan'], region:'East Asia', type:'cold-conflict', status:'active', severity:8, casualties:'N/A', startDate:'2006-10-09' },
  { _id:'9', name:'South China Sea Disputes', description:'Territorial disputes', countries:['China','Philippines','Vietnam'], region:'Southeast Asia', type:'territorial-dispute', status:'escalating', severity:7, casualties:'N/A', startDate:'2009-01-01' },
  { _id:'10', name:'Iran Nuclear Standoff', description:'Tensions over nuclear program', countries:['Iran','US','Israel'], region:'Middle East', type:'cold-conflict', status:'escalating', severity:8, casualties:'N/A', startDate:'2018-05-08' },
  { _id:'11', name:'Sahel Insurgency', description:'Jihadist conflicts across the Sahel', countries:['Mali','Niger','Burkina Faso','Chad'], region:'Africa', type:'insurgency', status:'active', severity:7, casualties:'N/A', startDate:'2012-01-16' },
];

function getStatusColor(status) {
  switch(status) { case 'escalating': return 'red'; case 'active': return 'amber'; case 'de-escalating': return 'green'; case 'frozen': return 'blue'; default: return 'blue'; }
}

export default function Conflicts() {
  const [conflicts, setConflicts] = useState(DEMO);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    conflictAPI.getAll().then(r => { if (r.data?.data?.length) setConflicts(r.data.data); }).catch(() => {});
  }, []);

  const filtered = filter === 'all' ? conflicts : conflicts.filter(c => c.status === filter);

  return (
    <div className="conflicts-page page-container">
      <h1 className="page-title">Conflict Tracker</h1>
      <p className="page-subtitle">Monitoring {conflicts.length} global conflicts and disputes</p>

      <div className="conflicts-filters">
        {['all','active','escalating','de-escalating','frozen'].map(f => (
          <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}>{f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}</button>
        ))}
      </div>

      <div className="conflicts-grid">
        {filtered.map((c, i) => (
          <div key={c._id} className="conflict-card glass-card fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="conflict-card-header">
              <div className="conflict-severity-ring" style={{ '--sev-color': c.severity >= 9 ? '#ef4444' : c.severity >= 7 ? '#f59e0b' : '#3b82f6' }}>
                <span>{c.severity}</span>
              </div>
              <div className="conflict-title-group">
                <h3>{c.name}</h3>
                <span className={`badge badge-${getStatusColor(c.status)}`}>{c.status}</span>
              </div>
            </div>
            <p className="conflict-desc">{c.description}</p>
            <div className="conflict-meta">
              <span><FiMapPin size={13} /> {c.region}</span>
              <span><FiUsers size={13} /> {c.countries.join(', ')}</span>
              <span><FiCalendar size={13} /> Since {new Date(c.startDate).getFullYear()}</span>
              {c.casualties && c.casualties !== 'N/A' && <span><FiAlertTriangle size={13} /> {c.casualties}</span>}
            </div>
            <div className="conflict-severity-bar">
              <div className="severity-bar">
                <div className="severity-bar-fill" style={{ width: `${c.severity * 10}%`, background: `linear-gradient(90deg, ${c.severity >= 9 ? '#ef4444' : c.severity >= 7 ? '#f59e0b' : '#3b82f6'}, ${c.severity >= 9 ? '#f97316' : c.severity >= 7 ? '#fbbf24' : '#60a5fa'})` }} />
              </div>
              <span className="sev-label">Severity {c.severity}/10</span>
            </div>
            <span className="badge badge-blue" style={{ fontSize: '0.65rem' }}>{c.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
