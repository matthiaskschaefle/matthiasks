import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { DURATION, EASE, STAGGER } from "@/lib/animations";
import TypedSectionLabel from "./components/TypedSectionLabel.jsx";
import { POSITIONING } from "./lib/positioning.js";
import HeroMorph from "./components/HeroMorph.jsx";
import GridField from "./components/GridField.jsx";
import CardFilm from "./components/CardFilm.jsx";
import { getImageDims } from "./components/mockups/imageDims.js";
import homeCss from "./styles/home.css?inline";

const MotionLink = motion.create(Link);

/*
 * Editorial work index: no cards, no borders. Each project is a media
 * stage plus a typographic row. The two paid, shipped projects with
 * measured results and the Mappe product take the full column; the other two share a two-up grid.
 */
const WORK = [
  {
    href: "/marcelo-gramas",
    context: "Paid client work, research, design system, shipped site, 2026",
    title: "What clients needed to see before asking for a quote",
    result:
      "4 client interviews. 8 contacts and 5 new jobs in the first month, by the client's count",
    imageSrc: "/assets/portfolio/2026/10/marcelo-gramas/mockup.webp",
    imageAlt:
      "Animation: 8 contacts and 5 new jobs in the first month by the client's count, then the live Marcelo Gramas site",
    film: {
      theme: {
        dark: "#122218",
        darkTop: "#2b4a32",
        light: "#f3f1e5",
        ink: "#1c2a1f",
        accent: "#2f6b3c",
      },
      numbers: {
        eyebrow: "Marcelo Gramas, first month, client's count",
        items: [
          { value: 8, label: "contacts through the site" },
          { value: 5, label: "became new jobs" },
        ],
      },
      visual: {
        kind: "browser",
        eyebrow: "marcelogramas.com.br",
        text: "A site clients read before calling.",
        url: "marcelogramas.com.br",
        images: ["/assets/portfolio/2026/10/marcelo-gramas/home-desktop.webp"],
      },
    },
    featured: true,
  },
  {
    href: "/delivery",
    context: "Paid client work, product redesign, field research, 2025",
    title: "Faster delivery confirmations, with complete records",
    result: "7 to 8s faster per stop, 2 fewer taps, 92% to 98% record compliance",
    imageSrc: "/assets/portfolio/2026/03/Mockup-Hero-scaled.png",
    imageAlt:
      "Animation: 7 to 8 seconds faster per stop and 98% record compliance, then the proof-of-delivery screen of the redesigned flow, with invented data",
    film: {
      theme: {
        dark: "#0d1630",
        darkTop: "#1e3a8a",
        light: "#eef1f6",
        ink: "#16181d",
        accent: "#2563eb",
      },
      numbers: {
        eyebrow: "Delivery app, pilot with 12 drivers",
        items: [
          { text: "7 to 8", label: "seconds faster per stop" },
          { value: 98, from: 92, suffix: "%", label: "record compliance, up from 92%" },
        ],
      },
      visual: {
        kind: "phones",
        eyebrow: "Proof of delivery",
        text: "Filled from the route. Checked at the door.",
        images: ["/assets/portfolio/2026/03/delivery-prototype-en.webp"],
      },
    },
    featured: true,
  },
  {
    href: "/mappe",
    context: "Personal product, UI, design system, front end, 2026",
    title: "The tracker I built for my own job search",
    result: "Daily AI job search, 3 inbox checks a day, 16 automated tests",
    imageSrc: "/assets/portfolio/2026/11/mappe/painel.webp",
    imageAlt:
      "Animation: daily AI job search, 3 inbox checks a day, 16 automated tests, then pieces of the Mappe interface with demo data",
    film: {
      theme: {
        dark: "#1f165a",
        darkTop: "#3c2baa",
        light: "#f1f1f3",
        ink: "#18181b",
        accent: "#4b37d1",
      },
      numbers: {
        eyebrow: "Mappe, my own job-search tracker",
        items: [
          { text: "Daily", label: "AI job search" },
          { value: 3, label: "inbox checks a day" },
          { value: 16, label: "automated tests" },
        ],
      },
      visual: {
        kind: "fragments",
        text: "Designed, built and used by me.",
        pieces: [
          {
            src: "/assets/portfolio/2026/11/mappe/painel.webp",
            iw: 1440,
            ih: 900,
            x: 0.096,
            y: 0.415,
            w: 0.3,
            h: 0.575,
            left: 0,
            top: 22,
            z: 90,
            size: 0.3,
            rot: -2,
          },
          {
            src: "/assets/portfolio/2026/11/mappe/painel.webp",
            iw: 1440,
            ih: 900,
            x: 0.43,
            y: 0.48,
            w: 0.43,
            h: 0.43,
            left: 34,
            top: 8,
            z: -120,
            size: 0.42,
            rot: 3,
          },
          {
            src: "/assets/portfolio/2026/11/mappe/vagas.webp",
            iw: 1440,
            ih: 900,
            x: 0.075,
            y: 0.205,
            w: 0.555,
            h: 0.345,
            left: 16,
            top: 58,
            z: 40,
            size: 0.48,
            rot: -2,
          },
          {
            src: "/assets/portfolio/2026/11/mappe/vagas.webp",
            iw: 1440,
            ih: 900,
            x: 0.675,
            y: 0.0,
            w: 0.265,
            h: 0.41,
            left: 62,
            top: 30,
            z: 150,
            size: 0.26,
            rot: 3,
          },
        ],
      },
    },
    featured: true,
  },
  {
    href: "/artesano",
    context: "Client work, brand identity, 2026",
    title: "A coffee shop logo that only existed as a JPG",
    result: "Approved the day after the brief, 4 logo files, 2-color system",
    imageSrc: "/assets/portfolio/2026/10/artesano/mockup-copos.webp",
    imageAlt:
      "Animation: from brief to approval in 1 day, 4 logo files, 2 brand colors, then the Artesano logo on takeaway cups (AI mockup)",
    film: {
      theme: {
        dark: "#2e201e",
        darkTop: "#4a3633",
        light: "#f7f7f7",
        ink: "#3d2b29",
        accent: "#3d2b29",
      },
      numbers: {
        eyebrow: "Artesano Cafeteria, brand identity",
        items: [
          { text: "1 day", label: "from brief to approval" },
          { value: 4, label: "logo files" },
          { value: 2, label: "brand colors" },
        ],
      },
      visual: {
        kind: "product",
        eyebrow: "From a blurry JPG",
        text: "To a mark ready for print.",
        images: ["/assets/portfolio/2026/10/artesano/mockup-copos.webp"],
      },
    },
  },
  {
    href: "/doctor",
    context: "Paid client work, research, UI design, 2024",
    title: "The questions patients asked before booking",
    result: "Logo and palette still in use",
    imageSrc: "/assets/portfolio/2025/11/mockup-helio.png",
    imageAlt:
      "Animation: the logo and palette are still in use, then two screens of the Dr. Hélio site on mobile",
    film: {
      theme: {
        dark: "#14233a",
        darkTop: "#2c4566",
        light: "#f4f5f7",
        ink: "#1d2b3f",
        accent: "#c98a1c",
      },
      numbers: {
        eyebrow: "Dr. Hélio, client website",
        items: [{ text: "In use", label: "the logo and palette I made" }],
      },
      visual: {
        kind: "phones",
        eyebrow: "Research first",
        text: "Built around what patients asked before booking.",
        images: [
          "/assets/portfolio/2025/09/doctor-mobile-01.png",
          "/assets/portfolio/2025/09/doctor-mobile-02.png",
        ],
      },
    },
  },
  {
    href: "/duopet",
    context: "Educational project, UX/UI, 2023",
    title: "DuoPet",
    result: "164 survey responses, 2 usability-testing rounds",
    imageSrc: "/assets/portfolio/2024/05/iPhone-12-Pro.png",
    imageAlt:
      "Animation: 164 survey responses and 2 usability-testing rounds, then two DuoPet prototype screens",
    film: {
      theme: {
        dark: "#1e3a5c",
        darkTop: "#4f84b0",
        light: "#eef3f8",
        ink: "#1d3047",
        accent: "#3f78a8",
      },
      numbers: {
        eyebrow: "DuoPet, course project",
        items: [
          { value: 164, label: "survey responses" },
          { value: 2, label: "usability-testing rounds" },
        ],
      },
      visual: {
        kind: "phones",
        eyebrow: "Vet booking app",
        text: "Tested twice, then redesigned.",
        images: [
          "/assets/portfolio/2026/07/duopet-mobile-01.png",
          "/assets/portfolio/2026/07/duopet-mobile-02.png",
        ],
      },
    },
  },
];

function TitleArrow() {
  return (
    <span className="work-arrow" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </span>
  );
}

function WorkTitle({ title }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <h3 className="work-title">
      {words.length > 0 ? `${words.join(" ")} ` : null}
      <span className="work-title-end">
        {last}
        <TitleArrow />
      </span>
    </h3>
  );
}

function WorkContext({ context }) {
  return <span className="work-context">{context}</span>;
}

function WorkItem({ href, context, title, result, imageSrc, imageAlt, film, featured, order = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const itemInitial = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 };
  const itemVisible = shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

  return (
    <MotionLink
      to={href}
      className={featured ? "work-item work-item--featured" : "work-item"}
      initial={itemInitial}
      whileInView={itemVisible}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: DURATION.slow,
        ease: EASE.out,
        delay: shouldReduceMotion ? 0 : order * STAGGER.base,
      }}
    >
      <div className="work-media">
        <div className="work-media-motion">
          {film ? (
            <div className="work-media-video">
              <CardFilm film={film} alt={imageAlt} />
            </div>
          ) : (
            // Real dimensions reserve the space, so Back restores the scroll
            // position before the lazy image has loaded.
            <img
              src={imageSrc}
              alt={imageAlt}
              width={getImageDims(imageSrc, "Home")?.width}
              height={getImageDims(imageSrc, "Home")?.height}
              loading="lazy"
              decoding="async"
            />
          )}
        </div>
      </div>
      <div className="work-row">
        <div className="work-info">
          <WorkContext context={context} />
        </div>
        <div className="work-main">
          <WorkTitle title={title} />
          {result ? <p className="work-result">{result}</p> : null}
        </div>
      </div>
    </MotionLink>
  );
}

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <style>{homeCss}</style>

      <main id="main" className="page home-page">
        <GridField />
        <div className="page-inner">
          {/* HERO */}
          <section className="hero">
            <HeroMorph />

            <div className="hero-content">
              <h1 className="hero-title">Matthias Schaefle</h1>
              <p className="hero-role">{POSITIONING.roleShort}</p>
              <div className="hero-copy">
                <p className="hero-subtitle">{POSITIONING.heroLine}</p>
              </div>
            </div>
          </section>

          {/* WORK INDEX */}
          <section className="work" aria-labelledby="work-heading">
            <div className="section-header">
              <TypedSectionLabel
                id="work-heading"
                className="section-label"
                prefersReducedMotion={shouldReduceMotion}
                standalone
              >
                Selected work
              </TypedSectionLabel>
              <span className="section-line" />
            </div>

            <WorkItem {...WORK[0]} order={0} />
            <WorkItem {...WORK[1]} order={0} />
            <WorkItem {...WORK[2]} order={0} />

            <div className="work-pair">
              {WORK.slice(3).map((item, i) => (
                <WorkItem key={item.href} {...item} order={i % 2} />
              ))}
            </div>
          </section>

          {/* TOOLS */}
          <section className="tools-strip" aria-labelledby="build-heading">
            <div className="section-header">
              <TypedSectionLabel
                id="build-heading"
                className="section-label"
                prefersReducedMotion={shouldReduceMotion}
                standalone
              >
                Build
              </TypedSectionLabel>
              <span className="section-line" />
            </div>
            <p className="tools-group-label" id="build-process-label">
              Design and code
            </p>
            <ul className="tools-row" aria-labelledby="build-process-label">
              <li className="tool-item">
                <img className="tool-icon tool-icon--figma" src="/assets/icons/figma.svg" alt="" />
                <span className="tool-name">Figma</span>
              </li>
              <li className="tool-item">
                <img className="tool-icon" src="/assets/icons/react.svg" alt="" />
                <span className="tool-name">React</span>
              </li>
              <li className="tool-item">
                <img className="tool-icon" src="/assets/icons/vite.svg" alt="" />
                <span className="tool-name">Vite</span>
              </li>
              <li className="tool-item">
                <img className="tool-icon" src="/assets/icons/framer.svg" alt="" />
                <span className="tool-name">Framer Motion</span>
              </li>
              <li className="tool-item">
                <img className="tool-icon" src="/assets/icons/html5.svg" alt="" />
                <span className="tool-name">HTML</span>
              </li>
              <li className="tool-item">
                <img className="tool-icon" src="/assets/icons/css3.svg" alt="" />
                <span className="tool-name">CSS</span>
              </li>
              <li className="tool-item">
                <img className="tool-icon" src="/assets/icons/javascript.svg" alt="" />
                <span className="tool-name">JavaScript</span>
              </li>
              <li className="tool-item">
                <img className="tool-icon" src="/assets/icons/git.svg" alt="" />
                <span className="tool-name">Git</span>
              </li>
            </ul>
            <p className="tools-group-label" id="build-ai-label">
              AI assistants in the workflow
            </p>
            <ul className="tools-row" aria-labelledby="build-ai-label">
              <li className="tool-item">
                <img className="tool-icon" src="/assets/icons/cursor.svg" alt="" />
                <span className="tool-name">Cursor</span>
              </li>
              <li className="tool-item">
                <img className="tool-icon" src="/assets/icons/openai.svg" alt="" />
                <span className="tool-name">Codex</span>
              </li>
              <li className="tool-item">
                <img className="tool-icon" src="/assets/icons/claude.svg" alt="" />
                <span className="tool-name">Claude</span>
              </li>
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
