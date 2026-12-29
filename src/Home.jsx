import { Link } from "react-router-dom";
import { POSITIONING } from "@/lib/positioning";
import { PROJECTS } from "@/lib/projects";
import GridField from "./components/GridField.jsx";
import ProjectMedia from "./components/ProjectMedia.jsx";
import homeCss from "./styles/home.css?inline";

const METHOD = [
  {
    title: "Research in the field",
    text: "I go where the work happens. Two days on delivery routes with five drivers, four interviews with people who had hired a landscaper, five with patients of a clinic.",
  },
  {
    title: "Prototypes people can answer to",
    text: "Early screens go back to the people who will use them. That is how the delivery drivers told me what happens when nobody is home.",
  },
  {
    title: "Delivery in code",
    text: "I design in Figma and ship in React. AI coding agents write much of the code. I set the requirements and check every result in the browser.",
  },
];

/** One project. The main ones take the full width, the others go under "More client work". */
function ProjectCard({ project }) {
  return (
    <Link
      to={project.href}
      className={project.featured ? "work-item work-item--featured" : "work-item"}
    >
      <div className="work-media">
        <ProjectMedia project={project} />
      </div>
      <div className="work-text">
        <div>
          <h3 className="work-title">{project.title}</h3>
          <p className="work-context">
            <strong>{project.name}.</strong> {project.context}
          </p>
        </div>
        <dl className="work-facts">
          <div>
            <dt>Result</dt>
            <dd>{project.result}</dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>{project.role}</dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <style>{homeCss}</style>

      <main id="main" className="page home-page">
        <GridField />
        <div className="page-inner">
          <section className="hero">
            <div className="hero-copy">
              <p className="hero-person">
                <img
                  src="/assets/portfolio/2026/12/portrait.webp"
                  alt=""
                  width="192"
                  height="192"
                />
                <span>
                  <strong>Matthias Schaefle</strong>
                  {POSITIONING.role}
                </span>
              </p>
              <h1 className="hero-title">{POSITIONING.heroLine}</h1>
              <p className="hero-origin">{POSITIONING.heroOrigin}</p>
              <div className="hero-actions">
                <Link to="#work" className="btn btn--primary btn--lg">
                  View work
                </Link>
                <a
                  href="mailto:matthias.k.schaefle@gmail.com"
                  className="btn btn--secondary btn--lg"
                >
                  Get in touch
                </a>
              </div>
              <p className="hero-proof">{POSITIONING.heroProof}</p>
            </div>

            <figure className="hero-visual" data-no-reveal>
              <div className="hero-visual__stage">
                <img
                  className="hero-visual__screen"
                  src="/assets/portfolio/2026/11/mappe/painel.webp"
                  alt="The Mappe dashboard, with demo data"
                  width="1440"
                  height="900"
                />
                <img
                  className="hero-visual__phone"
                  src="/assets/portfolio/2026/03/delivery-prototype-en.webp"
                  alt="The redesigned proof of delivery screen, with invented data"
                  width="544"
                  height="1088"
                />
              </div>
              <figcaption>Two of the projects below: Mappe and the delivery app.</figcaption>
            </figure>
          </section>

          <section className="work" id="work" aria-labelledby="work-heading">
            <h2 className="section-title" id="work-heading">
              Selected work
            </h2>
            {PROJECTS.filter((project) => project.featured).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </section>

          <section className="work work--more" aria-labelledby="more-heading">
            <h2 className="section-title" id="more-heading">
              More client work
            </h2>
            <div className="work-pair">
              {PROJECTS.filter((project) => !project.featured).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <p className="work-earlier">
              Earlier course work: <Link to="/duopet">DuoPet</Link>, a prototype for booking vet
              appointments, from 2023.
            </p>
          </section>

          <section className="method" aria-labelledby="method-heading">
            <h2 className="section-title" id="method-heading">
              How I work
            </h2>
            <div className="method-grid">
              {METHOD.map(({ title, text }) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
