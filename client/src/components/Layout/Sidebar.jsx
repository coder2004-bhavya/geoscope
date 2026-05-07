import { NavLink } from 'react-router-dom';
import { FiHome, FiBarChart2, FiRss, FiMap, FiAlertTriangle, FiBookmark, FiBell, FiTarget } from 'react-icons/fi';
import './Sidebar.css';

const navItems = [
  { path: '/', icon: FiHome, label: 'Home' },
  { path: '/dashboard', icon: FiBarChart2, label: 'Dashboard' },
  { path: '/feed', icon: FiRss, label: 'Live Feed' },
  { path: '/map', icon: FiMap, label: 'World Map' },
  { path: '/conflicts', icon: FiTarget, label: 'Conflicts' },
  { path: '/alerts', icon: FiBell, label: 'Alerts' },
  { path: '/bookmarks', icon: FiBookmark, label: 'Bookmarks' },
];

const regions = [
  'Global', 'Middle East', 'Europe', 'East Asia', 'South Asia',
  'Africa', 'Southeast Asia', 'North America', 'South America'
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'visible' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-nav">
          <div className="sidebar-section-title">Navigation</div>
          {navItems.map(item => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}>
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="sidebar-nav">
          <div className="sidebar-section-title">Regions</div>
          <div className="sidebar-regions">
            {regions.map(r => (
              <NavLink key={r} to={`/feed?region=${encodeURIComponent(r)}`}
                className="sidebar-region-tag" onClick={onClose}>
                {r}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-status">
            <span className="status-dot" />
            <span>Live Data Active</span>
          </div>
        </div>
      </aside>
    </>
  );
}
