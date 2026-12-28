import { Link } from "react-router-dom";
import { POSITIONING } from "@/lib/positioning";

const EMAIL = "matthias.k.schaefle@gmail.com";

/** The invitation at the end of every page. */
export default function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer-inner">
        <p className="footer-status">{POSITIONING.availability}</p>
        <p className="footer-invite">
          If your team needs someone who can do the research and build the interface, write to me.
        </p>
        <a className="footer-email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <div className="footer-bottom">
          <nav className="footer-links" aria-label="Footer">
            <Link to="/">Work</Link>
            <Link to="/about">About</Link>
            <Link to="/resume">Resume</Link>
            <a
              href="https://www.linkedin.com/in/matthiasks/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/matthiaskschaefle"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <Link to="/legal">Impressum</Link>
          </nav>
          <p>© {new Date().getFullYear()} Matthias Karl Schaefle, Berlin</p>
        </div>
      </div>
    </footer>
  );
}
