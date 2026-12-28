
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Mail,
  Library,
  Newspaper,
  Wrench,
  Info,
  Home,
  ChartNoAxesCombined,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <Link
            to="/"
            className="footer-brand"
            aria-label="Study Hub home"
          >
            <span className="footer-brand-icon">
              <GraduationCap size={22} />
            </span>
            <span>
              Study<span className="brand-accent">Hub</span>
            </span>
          </Link>

          <p className="footer-description">
            A focused space for clear explanations, structured learning,
            and better academic understanding.
          </p>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>

          <Link to="/">
            <Home size={14} /> Home
          </Link>

          <Link to="/subjects">
            <BookOpen size={14} /> Subjects
          </Link>

          <Link to="/library">
            <Library size={14} /> Library
          </Link>

          <Link to="/practice">
            <Newspaper size={14} /> Economics Updates
          </Link>

          <Link to="/study-tools">
            <Wrench size={14} /> Study Tools
          </Link>

          <Link to="/econometrics-lab">
            <ChartNoAxesCombined size={14} /> Econometrics Lab
          </Link>

          <Link to="/about">
            <Info size={14} /> About
          </Link>
        </div>

        <div className="footer-column footer-contact">
          <h2>Get in touch</h2>
          <p>Questions or feedback? Send a message.</p>

          <a
            href="mailto:myworld.intj@gmail.com"
            className="footer-email"
          >
            <Mail size={15} />
            myworld.intj@gmail.com
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} Study Hub. All rights reserved.
          </p>
          <span>Built for curious minds.</span>
        </div>
      </div>
    </footer>
  );
}
