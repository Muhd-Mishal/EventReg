import { Link, NavLink, Outlet } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

function Layout() {
  const { isAuthenticated, logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const themeIcon = theme === 'light' ? '\u263e' : '\u2600';
  const themeLabel = theme === 'light' ? 'Enable dark mode' : 'Enable light mode';

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/events">
          EventReg
        </Link>
        <div className="topbar-right">
          <nav className="nav-links">
            <NavLink to="/events">Events</NavLink>
            {isAuthenticated && <NavLink to="/my-registrations">My Registrations</NavLink>}
            {!isAuthenticated && <NavLink to="/login">Login</NavLink>}
            {!isAuthenticated && <NavLink to="/register">Sign Up</NavLink>}
          </nav>
          <div className="topbar-actions">
            <button
              aria-label={themeLabel}
              className="theme-toggle icon-toggle"
              title={themeLabel}
              type="button"
              onClick={toggleTheme}
            >
              <span aria-hidden="true">{themeIcon}</span>
            </button>
            {isAuthenticated && (
              <>
                <span className="user-badge">{user?.name || user?.username}</span>
                <button className="ghost-button" type="button" onClick={logout}>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="page-shell">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
