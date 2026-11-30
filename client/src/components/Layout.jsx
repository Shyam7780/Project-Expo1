import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  Home,
  Search,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../AuthContext.jsx";
import founditLogo from "../logo.png";
import "./Layout.css";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return navigate("/search");
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="app-shell">
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Dark Blue Sidebar */}
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <Link to="/" className="sidebar-brand" onClick={() => setMenuOpen(false)}>
          <img
            src={founditLogo}
            alt="FoundIT Recovery Service Logo"
            className="sidebar-logo-img"
          />
          <div className="brand-title">
            Found<span>It</span> <span className="brand-badge">GEO v2.4</span>
          </div>
          <div className="brand-sub">Geolocation Lost &amp; Found Network</div>
        </Link>

        <nav className="sidebar-nav">
          <NavLink to="/" end className="side-link" onClick={() => setMenuOpen(false)}>
            <Home size={18} />
            <div className="side-link-text">
              <span className="side-link-title">Dashboard</span>
              <span className="side-link-sub">Overview &amp; App Guide</span>
            </div>
          </NavLink>

          <NavLink to="/search" className="side-link" onClick={() => setMenuOpen(false)}>
            <Search size={18} />
            <div className="side-link-text">
              <span className="side-link-title">Find Lost Item</span>
              <span className="side-link-sub">Search &amp; Set Email Alerts</span>
            </div>
          </NavLink>

          <NavLink to="/found" className="side-link" onClick={() => setMenuOpen(false)}>
            <CheckCircle2 size={18} />
            <div className="side-link-text">
              <span className="side-link-title">Report Found Item</span>
              <span className="side-link-sub">Upload Photo &amp; Pin Location</span>
            </div>
          </NavLink>

          <NavLink to="/support" className="side-link" onClick={() => setMenuOpen(false)}>
            <HelpCircle size={18} />
            <div className="side-link-text">
              <span className="side-link-title">Support &amp; Helpdesk</span>
              <span className="side-link-sub">Drop-off &amp; Queries</span>
            </div>
          </NavLink>

          {!user?.phoneVerified && (
            <NavLink to="/verify-phone" className="side-link" onClick={() => setMenuOpen(false)}>
              <ShieldCheck size={18} />
              <div className="side-link-text">
                <span className="side-link-title">Verify Phone</span>
                <span className="side-link-sub">Required for Searching</span>
              </div>
            </NavLink>
          )}
        </nav>

        <div className="sidebar-footer">
          <ShieldCheck size={18} style={{ marginBottom: 4 }} />
          <div>Campus Safety Verified</div>
        </div>
      </aside>

      {/* Right Main Area */}
      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <form className="top-search" onSubmit={handleSearch}>
              <Search size={16} color="#94a3b8" />
              <input
                type="text"
                placeholder="Search item, keyword or location (e.g. Wallet, Earphones)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" className="top-search-btn">
                Search
              </button>
            </form>
          </div>

          <div className="topbar-right">
            <div className="gps-pill">
              <span className="gps-dot" /> GPS Active
            </div>

            {user && (
              <>
                <div className="user-profile" title={user.email}>
                  <div className="user-avatar">
                    {user.picture ? (
                      <img src={user.picture} alt="" referrerPolicy="no-referrer" />
                    ) : (
                      (user.name || "U")[0].toUpperCase()
                    )}
                  </div>
                  <div className="user-meta">
                    <div className="user-name-row">
                      <span>{(user.name || "User").split(" ")[0]}</span>
                      {user.phoneVerified && <span className="verified-tag">Verified</span>}
                    </div>
                    <span className="user-email">{user.email}</span>
                  </div>
                </div>

                <button className="logout-btn" onClick={logout}>
                  <LogOut size={15} /> Log Out
                </button>
              </>
            )}
          </div>
        </header>

        <main className="page-content">{children}</main>

        <footer className="app-footer">
          <span>🛡️ FoundIT Network · University Geolocation Lost &amp; Found</span>
          <span>Made with 💜 · Khoye hue ko apno se milao</span>
        </footer>
      </div>
    </div>
  );
}