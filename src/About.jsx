import { Link } from "react-router-dom";
import { getImageDims } from "./components/mockups/imageDims.js";
import aboutCss from "./styles/about.css?inline";

const STEPS = [
  {
    period: "2014 to 2022",
    title: "Biology and teaching",
    img: "/assets/portfolio/2026/07/story-spitz-bridge.webp",
    alt: "Matthias with his German Spitz on a wooden bridge in the woods",
    position: "50% 62%",
    body: (
      <p>
        I studied Biological Sciences in Minas Gerais, with an academic exchange at TUM in Munich,
        and taught biology in schools from 2020 to 2022. Research taught me to measure before I
        conclude. Teaching taught me to explain in plain words.
      </p>
    ),
  },
  {
    period: "2023 to 2025",
    title: "Field research",
    img: "/assets/portfolio/2026/04/IMG-20260328-WA0013.jpg",
    alt: "A package with its shipping label and a phone, photographed on a delivery route",
    body: (
      <p>
        My first UX project was a course prototype, <Link to="/duopet">DuoPet</Link>, with a survey
        of 164 pet owners. For the <Link to="/delivery">delivery app</Link> I rode along with
        drivers who make 80 to 130 stops a day. The redesign cut 7 to 8 seconds per stop in the
        pilot.
      </p>
    ),
  },
  {
    period: "2024 to today",
    title: "Product design",
    img: "/assets/portfolio/2026/10/marcelo-gramas/home-desktop.webp",
    alt: "The homepage of the Marcelo Gramas website",
    body: (
      <p>
        I work as a freelancer, from research to the final files. The{" "}
        <Link to="/marcelo-gramas">Marcelo Gramas</Link> site has brought in 13+ paid jobs since
        October 2026. The logo and palette I made for <Link to="/doctor">Dr. Hélio</Link> in 2024
        are still in use. For <Link to="/artesano">Artesano</Link> I turned a JPG seal into a
        print-ready identity.
      </p>
    ),
  },
  {
    period: "2026",
    title: "Code and AI engineering",
    img: "/assets/portfolio/2026/11/mappe/painel.webp",
    alt: "The Mappe dashboard, with demo data",
    body: (
      <p>
        I moved to Berlin in May and built <Link to="/mappe">Mappe</Link>, the app that runs my own
        job search, in React, TypeScript, and Supabase. I am studying AI Software Development with
        Deutsch für den Beruf at WBS Coding School until March 2027.
      </p>
    ),
  },
];

const SKILLS = [
  { title: "Research", text: "User interviews, field observation, surveys, usability testing" },
  {
    title: "Design",
    text: "Figma, wireframes, prototypes, design systems, information architecture, brand identity",
  },
  {
    title: "Code",
    text: "React, TypeScript, JavaScript, HTML and CSS, Vite, Tailwind, Supabase, Framer Motion, Git",
  },
  { title: "AI tools", text: "Claude Code, Codex, Cursor" },
  { title: "Languages", text: "Portuguese (native), English (fluent), German (B2)" },
];

export default function AboutPage() {
  return (
    <>
      <style>{aboutCss}</style>

      <main id="main" className="page">
        <div className="page-inner">
          <section className="about-hero">
            <div>
              <h1 className="about-title">About Matthias Schaefle</h1>
              <p className="about-lead">
                I am a UX/UI Designer and Design Engineer in Berlin. I watch how people actually
                work, design the interface, and build it in React and TypeScript.
              </p>
              <p className="about-text">
                I am Brazilian and German, with both citizenships. I am looking for a product team
                in Berlin or remote.
              </p>
            </div>
            <img
              src="/assets/portfolio/2026/07/story-berlin.webp"
              alt="Matthias, on the left, by the Spree river in Berlin on a sunny day"
              width="1200"
              height="1500"
            />
          </section>

          <section className="about-section" aria-labelledby="path-heading">
            <h2 id="path-heading">From biology to code</h2>
            <ol className="about-steps">
              {STEPS.map(({ period, title, img, alt, position, body }) => (
                <li className="about-step" key={title}>
                  <img
                    src={img}
                    alt={alt}
                    width={getImageDims(img, "About")?.width}
                    height={getImageDims(img, "About")?.height}
                    style={position ? { objectPosition: position } : undefined}
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <p className="about-step__period">{period}</p>
                    <h3>{title}</h3>
                    {body}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="about-section" aria-labelledby="skills-heading">
            <h2 id="skills-heading">Skills and tools</h2>
            <div className="about-skills">
              {SKILLS.map(({ title, text }) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            className="about-section about-section--last"
            id="colophon"
            aria-labelledby="colophon-heading"
          >
            <h2 id="colophon-heading">How this site was built</h2>
            <p className="about-text">
              Designed in Figma, built and shipped by me in React and Vite. Type in Mona Sans and
              Figtree. The case films come from a small script I wrote: it opens each product in a
              headless browser, moves a drawn cursor through the real screens, and cuts the scenes
              with ffmpeg. The source is public on{" "}
              <a href="https://github.com/matthiaskschaefle/matthiasks">GitHub</a>.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
