import { Link } from "react-router-dom";
import { nextProject } from "@/lib/projects";
import ProjectMedia from "../ProjectMedia.jsx";

function Arrow({ back = false }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={back ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The end of a case: what I learned, then the way on. */
export default function CaseClosing({ id, children }) {
  const next = nextProject(id);
  return (
    <footer className="case-closing">
      <p className="case-closing__lesson">{children}</p>
      <nav className="case-closing__nav" aria-label="More projects">
        <Link to={next.href} className="next-project">
          <span className="next-project__media">
            <ProjectMedia project={next} still />
          </span>
          <span className="next-project__text">
            <span className="next-project__label">Next project</span>
            <span className="next-project__title">
              {next.title} <Arrow />
            </span>
            <span className="next-project__context">{next.context}</span>
          </span>
        </Link>
        <Link to={{ pathname: "/", hash: "#work" }} className="btn btn--secondary btn--lg">
          <Arrow back />
          All projects
        </Link>
      </nav>
    </footer>
  );
}
