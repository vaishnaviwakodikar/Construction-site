import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, darkMode, setDarkMode } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <div className="navbar-inner">
          
          <Link to="/projects" className="navbar-logo">
            <div className="navbar-logo-icon">
              <svg viewBox="0 0 24 24" className="navbar-logo-svg">
                <path d="M3 21V7l9-4 9 4v14H3zm2-2h4v-4H5v4zm0-6h4v-4H5v4zm6 6h4v-4h-4v4zm0-6h4v-4h-4v4zm6 6h4v-4h-4v4zm0-6h4v-4h-4v4z"/>
              </svg>
            </div>
            <span className="navbar-logo-text">
              FIELD<span className="navbar-logo-accent">SPAN</span>
            </span>
          </Link>

          
          <nav className="navbar-links">
            <Link
              to="/projects"
              className={`navbar-link ${location.pathname === '/projects' ? 'navbar-link--active' : ''}`}
            >
              Projects
            </Link>
            <Link
              to="/dpr"
              className={`navbar-link ${location.pathname === '/dpr' ? 'navbar-link--active' : ''}`}
            >
              New DPR
            </Link>
          </nav>

          
          <div className="navbar-right">
            
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="navbar-icon-btn"
              title="Toggle dark mode"
            >
              {darkMode ? (
                <svg viewBox="0 0 24 24" className="navbar-icon">
                  <path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2a7 7 0 1 1 0-14 7 7 0 0 1 0 14zM11 1h2v3h-2V1zm0 19h2v3h-2v-3zM3.515 4.929l1.414-1.414L7.05 5.636 5.636 7.05 3.515 4.929zm13.021 13.021 1.414-1.414 2.121 2.121-1.414 1.414-2.121-2.121zM1 11h3v2H1v-2zm19 0h3v2h-3v-2zM4.929 20.485 3.515 19.07l2.121-2.121 1.414 1.414-2.121 2.121zm13.021-13.02 1.414-1.415 2.121 2.121-1.414 1.414-2.121-2.12z"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="navbar-icon">
                  <path d="M10 7a7 7 0 0 0 12 4.9v.1c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2h.1A6.979 6.979 0 0 0 10 7z"/>
                </svg>
              )}
            </button>

            
            {user && (
              <div className="navbar-user">
                <div className="navbar-avatar">{user.avatar}</div>
                <div className="navbar-user-info">
                  <p className="navbar-user-name">{user.name}</p>
                  <p className="navbar-user-role">{user.role}</p>
                </div>
                <button onClick={handleLogout} className="navbar-signout">
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile nav */}
        <div className="navbar-mobile">
          <Link
            to="/projects"
            className={`navbar-mobile-link ${location.pathname === '/projects' ? 'navbar-mobile-link--active' : ''}`}
          >
            Projects
          </Link>
          <Link
            to="/dpr"
            className={`navbar-mobile-link ${location.pathname === '/dpr' ? 'navbar-mobile-link--active' : ''}`}
          >
            New DPR
          </Link>
        </div>
      </div>
    </header>
  );
}