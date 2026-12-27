
import {
  BookOpen,
  GraduationCap,
  Home,
  Library,
  ClipboardCheck,
  Wrench,
  ChartNoAxesCombined,
  Info,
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
        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
          aria-label="Study Hub home"
        >
          <span className="brand-icon">
            <GraduationCap size={24} strokeWidth={2.1} />
          </span>

          <span className="brand-copy">
            <span className="brand-name">
              Study<span className="brand-accent">Hub</span>
            </span>
            <span className="brand-tagline">
              Learn. Understand. Excel.
            </span>
          </span>
        </Link>

        <nav
          className={`main-navigation ${
            isMenuOpen ? "mobile-menu-open" : ""
          }`}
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
            <BookOpen size={17} />
            <span>Subjects</span>
          </NavLink>

          <NavLink
            to="/library"
            className="nav-link"
            onClick={closeMenu}
          >
            <Library size={17} />
            <span>Library</span>
          </NavLink>

          <NavLink
            to="/practice"
            className="nav-link"
            onClick={closeMenu}
          >
            <ClipboardCheck size={17} />
            <span>Practice</span>
          </NavLink>

          <NavLink
            to="/study-tools"
            className="nav-link"
            onClick={closeMenu}
          >
            <Wrench size={17} />
            <span>Study Tools</span>
          </NavLink>

          <NavLink
            to="/econometrics-lab"
            className="nav-link"
            onClick={closeMenu}
          >
            <ChartNoAxesCombined size={17} />
            <span>Econometrics Lab</span>
          </NavLink>

          <NavLink
            to="/about"
            className="nav-link"
            onClick={closeMenu}
          >
            <Info size={17} />
            <span>About</span>
          </NavLink>
        </nav>

        <div className="header-actions">
          <div className="header-theme-toggle">
            <ThemeToggle />
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() =>
              setIsMenuOpen((previous) => !previous)
            }
            aria-label={
              isMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
