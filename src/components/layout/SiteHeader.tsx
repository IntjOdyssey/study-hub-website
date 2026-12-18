import {
  GraduationCap,
  Home,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import ThemeToggle from "../common/ThemeToggle";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <a className="skip-to-content" href="#main-content">
        Skip to main content
      </a>
      <div className="header-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <GraduationCap size={23} />
          </span>

          <span>
            Study<span className="brand-accent">Hub</span>
          </span>
        </Link>

        <nav
          className={`main-navigation ${isMenuOpen ? "mobile-menu-open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          <NavLink
            to="/"
            end
            className="nav-link"
            onClick={closeMenu}
          >
            <Home size={17} />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/subjects"
            className="nav-link"
            onClick={closeMenu}
          >
            <span>Subjects</span>
          </NavLink>

          <NavLink
            to="/admin"
            className="nav-link"
            onClick={closeMenu}
          >
            <LayoutDashboard size={17} />
            <span>Admin</span>
          </NavLink>
        </nav>

        <div className="header-theme-toggle">
          <ThemeToggle />
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}