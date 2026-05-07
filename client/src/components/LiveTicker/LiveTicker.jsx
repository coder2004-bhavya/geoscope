import { useState, useEffect } from 'react';
import { useLiveEvents, useLiveStats } from '../../hooks/useSocket';
import { FiRadio, FiAlertTriangle, FiTrendingDown, FiTrendingUp, FiMinus, FiWifi, FiWifiOff, FiClock } from 'react-icons/fi';
import './LiveTicker.css';

export default function LiveTicker() {
  const { events, connected } = useLiveEvents(30);
  const { stats } = useLiveStats();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const latestEvents = events.slice(0, 8);

  return (
    <div className="live-ticker-wrapper">
      {/* Connection status + clock */}
      <div className="ticker-status-bar">
        <div className={`ticker-status ${connected ? 'online' : 'offline'}`}>
          {connected ? <FiWifi size={11} /> : <FiWifiOff size={11} />}
          <span>{connected ? 'LIVE' : 'OFFLINE'}</span>
        </div>
        <div className="ticker-clock">
          <FiClock size={11} />
          <span>{now.toLocaleTimeString('en-US', { hour12: false })}</span>
          <span className="ticker-date">{now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        {stats && (
          <div className="ticker-live-stats">
            <span className="ticker-stat"><strong>{stats.totalArticles?.toLocaleString()}</strong> tracked</span>
            <span className="ticker-stat-sep">|</span>
            <span className="ticker-stat"><strong>{stats.articlesPerMinute}</strong>/min</span>
            <span className="ticker-stat-sep">|</span>
            <span className="ticker-stat"><strong>{stats.sourcesActive}</strong> sources</span>
          </div>
        )}
      </div>

      {/* Scrolling ticker */}
      <div className="ticker-scroll-area">
        <div className="ticker-label">
          <FiRadio size={12} className="ticker-pulse" />
          <span>LIVE FEED</span>
        </div>
        <div className="ticker-track">
          <div className="ticker-scroll">
            {latestEvents.length > 0 ? latestEvents.map((evt, i) => (
              <div key={evt.id || i} className={`ticker-item ${evt.isBreaking ? 'breaking' : ''} ${evt.severity}`}>
                {evt.isBreaking && <span className="ticker-breaking-tag">BREAKING</span>}
                <span className={`ticker-severity-dot ${evt.severity}`} />
                <span className="ticker-source">{evt.source}</span>
                <span className="ticker-text">{evt.title}</span>
                <span className={`ticker-sentiment ${evt.sentiment?.label}`}>
                  {evt.sentiment?.label === 'negative' ? <FiTrendingDown size={10} /> : evt.sentiment?.label === 'positive' ? <FiTrendingUp size={10} /> : <FiMinus size={10} />}
                </span>
                <span className="ticker-time">{new Date(evt.timestamp).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
              </div>
            )) : (
              <div className="ticker-item waiting">
                <span className="ticker-text">Connecting to live intelligence feed...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
