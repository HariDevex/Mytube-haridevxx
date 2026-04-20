import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/trending', label: 'Trending', icon: '🔥' },
    { path: '/subscriptions', label: 'Subscriptions', icon: '📺' },
    { path: '/library', label: 'Library', icon: '📚' },
    { path: '/history', label: 'History', icon: '🕒' },
  ];

  const secondaryItems = [
    { path: '/liked', label: 'Liked Videos', icon: '👍' },
    { path: '/watchlater', label: 'Watch Later', icon: '⏰' },
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-divider"></div>

      <nav className="sidebar-nav">
        <h3 className="sidebar-section-title">Library</h3>
        {secondaryItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-divider"></div>

      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Subscriptions</h3>
        <div className="subscription-item">
          <img src="https://picsum.dev/seed/avatar1/100/100" alt="Channel" className="subscription-avatar" />
          <span>CodeMaster</span>
        </div>
        <div className="subscription-item">
          <img src="https://picsum.dev/seed/avatar2/100/100" alt="Channel" className="subscription-avatar" />
          <span>Nature Explorer</span>
        </div>
        <div className="subscription-item">
          <img src="https://picsum.dev/seed/avatar3/100/100" alt="Channel" className="subscription-avatar" />
          <span>Music Academy</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;