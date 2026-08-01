import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useNotify } from "../../hooks/useNotify";
import "./TopNav.css";

const IconHome = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
    <path d="M9 21V12h6v9" />
  </svg>
);

const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);

const IconLogout = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const IconUsers = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const TopNav = () => {
  const { user, logout } = useAuth();
  const { notify } = useNotify();

  const handleLogout = () => {
    logout();
    notify("Déconnexion réussie", "success");
  };

  return (
    <>
      <header className="top-bar">
        <Link to="/" className="top-bar__brand">Aurore</Link>
        <div className="top-bar__user">
          <IconUser />
          <span>{user?.username}</span>
          <button type="button" className="top-bar__logout" onClick={handleLogout} aria-label="Se déconnecter">
            <IconLogout />
          </button>
        </div>
      </header>

      <nav className="bottom-nav" aria-label="Navigation principale">
        <NavLink to="/" end className={({ isActive }) => `bottom-nav__item${isActive ? " active" : ""}`}>
          <IconHome />
          <span>Articles</span>
        </NavLink>
        {user?.role === "admin" && (
          <NavLink to="/admin/users" className={({ isActive }) => `bottom-nav__item${isActive ? " active" : ""}`}>
            <IconUsers />
            <span>Utilisateurs</span>
          </NavLink>
        )}
      </nav>

      <Link to="/posts/create" className="fab" aria-label="Créer un article">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </Link>
    </>
  );
};

export default TopNav;
