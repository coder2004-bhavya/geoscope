import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiGlobe, FiSearch, FiBell, FiUser, FiLogOut, FiMenu } from 'react-icons/fi';
import './Navbar.css';

export default function Navbar({ alertCount = 0, onToggleSidebar }) {
  const { user, logout, isAuth } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-left">
        <button className="navbar-menu-btn" onClick={onToggleSidebar}>
          <FiMenu size={20} />
        </button>
        <Link to="/" className="navbar-logo">
          <div className="navbar-logo-icon">
            <FiGlobe size={22} />
          </div>
          <span className="navbar-logo-text">Geo<span className="logo-accent">Scope</span></span>
        </Link>
      </div>

      <div className="navbar-center">
        <div className={`navbar-search ${searchOpen ? 'open' : ''}`}>
          <FiSearch size={16} className="search-icon" />
          <input type="text" placeholder="Search news, conflicts, regions..." className="search-input"
            onFocus={() => setSearchOpen(true)} onBlur={() => setSearchOpen(false)} />
        </div>
      </div>

      <div className="navbar-right">
        <Link to="/alerts" className="navbar-icon-btn" title="Alerts">
          <FiBell size={18} />
          {alertCount > 0 && <span className="alert-badge">{alertCount}</span>}
        </Link>

        {isAuth ? (
          <div className="navbar-user" onClick={() => setUserMenuOpen(!userMenuOpen)}>
            <div className="navbar-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
            {userMenuOpen && (
              <div className="user-dropdown">
                <div className="dropdown-header">
                  <strong>{user?.name}</strong>
                  <small>{user?.email}</small>
                </div>
                <hr />
                <Link to="/bookmarks" className="dropdown-item">Bookmarks</Link>
                <button className="dropdown-item danger" onClick={logout}>
                  <FiLogOut size={14} /> Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
        )}
      </div>
    </nav>
  );
}
