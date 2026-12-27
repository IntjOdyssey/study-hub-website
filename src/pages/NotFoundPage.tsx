import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Home,
  Library,
  Search,
  Telescope,
} from "lucide-react";

const quickLinks = [
  {
    title: "Home",
    description: "Return to the Study Hub homepage.",
    to: "/",
    icon: Home,
  },
  {
    title: "Subjects",
    description: "Explore subjects and learning resources.",
    to: "/subjects",
    icon: BookOpen,
  },
  {
    title: "Library",
    description: "Browse notes, books and study material.",
    to: "/library",
    icon: Library,
  },
  {
    title: "Economics Updates",
    description: "Read the latest economics briefings.",
    to: "/practice",
    icon: Compass,
  },
];

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <main className="not-found-page">
      <style>{`
        .not-found-page {
          --nf-accent: var(--primary, #6366f1);
          --nf-muted: var(--text-secondary, #94a3b8);
          width: 100%;
          min-height: min(780px, calc(100vh - 90px));
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(28px, 5vw, 64px) 18px;
          color: var(--text-primary, #e2e8f0);
        }

        .not-found-shell {
          width: min(100%, 920px);
          margin: 0 auto;
        }

        .not-found-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          border: 1px solid rgba(129, 140, 248, .24);
          border-radius: 28px;
          padding: clamp(28px, 6vw, 58px);
          background:
            radial-gradient(circle at 85% 12%, rgba(99, 102, 241, .28), transparent 32%),
            radial-gradient(circle at 7% 100%, rgba(14, 165, 233, .15), transparent 35%),
            linear-gradient(130deg, #10182b 0%, #121d36 55%, #19264a 100%);
          box-shadow: 0 24px 70px rgba(2, 6, 23, .2);
          color: #f8fafc;
        }

        .not-found-orbit {
          position: absolute;
          z-index: -1;
          width: 330px;
          height: 330px;
          right: -110px;
          top: -135px;
          border: 1px solid rgba(199, 210, 254, .17);
          border-radius: 50%;
          box-shadow:
            0 0 0 34px rgba(199, 210, 254, .035),
            0 0 0 72px rgba(199, 210, 254, .025);
          pointer-events: none;
        }

        .not-found-brand {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 34px;
          color: #c7d2fe;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .not-found-brand-mark {
          display: grid;
          width: 34px;
          height: 34px;
          place-items: center;
          border: 1px solid rgba(165, 180, 252, .28);
          border-radius: 11px;
          background: rgba(99, 102, 241, .16);
        }

        .not-found-content {
          position: relative;
          max-width: 630px;
        }

        .not-found-code {
          display: block;
          margin: 0 0 8px;
          color: #a5b4fc;
          font-size: clamp(76px, 14vw, 132px);
          font-weight: 850;
          letter-spacing: -.085em;
          line-height: .92;
          text-shadow: 0 12px 35px rgba(99, 102, 241, .22);
        }

        .not-found-title {
          margin: 17px 0 12px;
          color: #f8fafc;
          font-size: clamp(25px, 4vw, 38px);
          font-weight: 780;
          letter-spacing: -.9px;
          line-height: 1.15;
        }

        .not-found-description {
          max-width: 540px;
          margin: 0;
          color: #cbd5e1;
          font-size: 14px;
          line-height: 1.85;
        }

        .not-found-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 11px;
          margin-top: 27px;
        }

        .not-found-button {
          display: inline-flex;
          min-height: 44px;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: 1px solid transparent;
          border-radius: 11px;
          padding: 0 16px;
          font: inherit;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          cursor: pointer;
          transition: transform .2s ease, background .2s ease, border-color .2s ease;
        }

        .not-found-button:hover {
          transform: translateY(-2px);
        }

        .not-found-button-primary {
          color: #fff;
          background: linear-gradient(110deg, #4f46e5, #6366f1);
          box-shadow: 0 8px 22px rgba(79, 70, 229, .28);
        }

        .not-found-button-secondary {
          color: #e2e8f0;
          border-color: rgba(148, 163, 184, .3);
          background: rgba(15, 23, 42, .35);
        }

        .not-found-links-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 12px;
          margin: 27px 2px 13px;
        }

        .not-found-eyebrow {
          margin: 0 0 5px;
          color: var(--nf-accent);
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .not-found-links-title {
          margin: 0;
          color: var(--text-primary, #e2e8f0);
          font-size: 19px;
          font-weight: 760;
          letter-spacing: -.35px;
        }

        .not-found-link-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
        }

        .not-found-link-card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          gap: 14px;
          padding: 17px;
          border: 1px solid var(--border, rgba(148, 163, 184, .2));
          border-radius: 16px;
          background: var(--surface, rgba(15, 23, 42, .55));
          color: var(--text-primary, #e2e8f0);
          text-decoration: none;
          transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;
        }

        .not-found-link-card:hover {
          transform: translateY(-3px);
          border-color: rgba(99, 102, 241, .55);
          box-shadow: 0 12px 28px rgba(2, 6, 23, .1);
        }

        .not-found-link-icon {
          display: grid;
          width: 38px;
          height: 38px;
          place-items: center;
          border: 1px solid rgba(99, 102, 241, .2);
          border-radius: 12px;
          background: rgba(99, 102, 241, .1);
          color: var(--nf-accent);
        }

        .not-found-link-copy {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .not-found-link-copy strong {
          font-size: 12px;
          font-weight: 750;
        }

        .not-found-link-copy span {
          color: var(--nf-muted);
          font-size: 10px;
          line-height: 1.6;
        }

        .not-found-footnote {
          margin: 17px 3px 0;
          color: var(--nf-muted);
          font-size: 10px;
          text-align: center;
        }

        @media (max-width: 760px) {
          .not-found-page {
            min-height: auto;
            padding: 26px 14px 44px;
          }

          .not-found-hero {
            border-radius: 22px;
          }

          .not-found-link-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 420px) {
          .not-found-brand {
            margin-bottom: 27px;
          }

          .not-found-actions {
            flex-direction: column;
          }

          .not-found-button {
            width: 100%;
          }

          .not-found-link-grid {
            gap: 9px;
          }

          .not-found-link-card {
            padding: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .not-found-button,
          .not-found-link-card {
            transition: none;
          }

          .not-found-button:hover,
          .not-found-link-card:hover {
            transform: none;
          }
        }
      `}</style>

      <div className="not-found-shell">
        <section className="not-found-hero" aria-labelledby="not-found-title">
          <div className="not-found-orbit" aria-hidden="true" />

          <div className="not-found-brand">
            <span className="not-found-brand-mark">
              <GraduationCap size={19} />
            </span>
            Study Hub <span aria-hidden="true">·</span> Learn. Understand. Excel.
          </div>

          <div className="not-found-content">
            <span className="not-found-code" aria-label="Error 404">
              404
            </span>
            <h1 className="not-found-title" id="not-found-title">
              Looks like this page
              <br />
              is off the syllabus.
            </h1>
            <p className="not-found-description">
              The page you are looking for may have moved, been renamed, or
              no longer exists. Let’s get you back to something useful.
            </p>

            <div className="not-found-actions">
              <Link to="/" className="not-found-button not-found-button-primary">
                <Home size={16} />
                Back to homepage
                <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="not-found-button not-found-button-secondary"
                onClick={() => navigate(-1)}
              >
                <ArrowLeft size={15} />
                Go back
              </button>
            </div>
          </div>
        </section>

        <section aria-labelledby="not-found-links-title">
          <div className="not-found-links-heading">
            <div>
              <p className="not-found-eyebrow">Find your way</p>
              <h2 className="not-found-links-title" id="not-found-links-title">
                Explore Study Hub
              </h2>
            </div>
            <Telescope
              size={23}
              color="var(--text-secondary, #94a3b8)"
              aria-hidden="true"
            />
          </div>

          <div className="not-found-link-grid">
            {quickLinks.map(({ title, description, to, icon: Icon }) => (
              <Link className="not-found-link-card" to={to} key={title}>
                <span className="not-found-link-icon">
                  <Icon size={18} />
                </span>
                <span className="not-found-link-copy">
                  <strong>{title}</strong>
                  <span>{description}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <p className="not-found-footnote">
          <Search
            size={11}
            style={{ verticalAlign: "-2px", marginRight: 5 }}
          />
          Lost is temporary. Learning continues.
        </p>
      </div>
    </main>
  );
}
