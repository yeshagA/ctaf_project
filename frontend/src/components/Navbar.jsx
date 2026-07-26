import { NavLink, useNavigate } from 'react-router-dom';
import { Sun, Moon, LogOut, LayoutDashboard, FilePlus2, ListChecks } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          <span className="navbar__brand-mark mono">CTAF//</span>
          <span className="navbar__brand-name">Proposal Portal</span>
        </NavLink>

        {isAuthenticated && (
          <nav className="navbar__links">
            <NavLink to="/dashboard" className="navbar__link">
              <LayoutDashboard size={16} />
              Dashboard
            </NavLink>
            <NavLink to="/proposals" className="navbar__link">
              <ListChecks size={16} />
              Proposals
            </NavLink>
            <NavLink to="/proposals/new" className="navbar__link">
              <FilePlus2 size={16} />
              New Submission
            </NavLink>
          </nav>
        )}

        <div className="navbar__actions">
          <button
            className="navbar__icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          {isAuthenticated ? (
            <div className="navbar__user">
              <span className="navbar__user-name">{user?.name}</span>
              <button className="navbar__icon-btn" onClick={handleLogout} title="Log out" aria-label="Log out">
                <LogOut size={17} />
              </button>
            </div>
          ) : (
            <div className="navbar__auth-links">
              <NavLink to="/login" className="navbar__link navbar__link--plain">
                Log in
              </NavLink>
              <NavLink to="/signup" className="navbar__cta">
                Sign up
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}