import { projectById } from "@/lib/projects";
import CaseClosing from "./components/case/CaseClosing.jsx";
import CaseNav from "./components/case/CaseNav.jsx";
import CaseOpening from "./components/case/CaseOpening.jsx";
import CaseSection from "./components/case/CaseSection.jsx";
import Compare from "./components/case/Compare.jsx";
import ProjectMedia from "./components/ProjectMedia.jsx";
import AnnotatedMockup from "./components/mockups/AnnotatedMockup.jsx";
import Figure from "./components/mockups/Figure.jsx";
import SnapGallery from "./components/mockups/SnapGallery.jsx";
import caseCss from "./styles/case.css?inline";

const project = projectById("doctor");

const CASE_SECTIONS = [
  { id: "research", label: "Research" },
  { id: "evaluation", label: "Old and new" },
  { id: "ia", label: "Structure" },
  { id: "the-mark", label: "Identity" },
  { id: "the-redesign", label: "Pages" },
  { id: "outcome", label: "Outcome" },
];

const OPENING = {
  title: project.title,
  subtitle:
    "Dr. Hélio Alves is a plastic surgeon in São Paulo with 16 years of experience in corrective body surgery.",
  points: [
    {
      label: "Context",
      text: "Patients asked about procedures, prices, and insurance. The site did not answer.",
    },
    {
      label: "Challenge",
      text: "Turn the questions people ask before booking into pages, and keep the blue he already wore.",
    },
    {
      label: "Delivered",
      text: "Research, structure, UI, a WordPress site, and a logo with its style guide.",
    },
  ],
  facts: [
    { label: "Client", value: "Dr. Hélio Alves, plastic surgeon" },
    { label: "Role", value: "UX/UI and brand designer" },
    { label: "Timeline", value: "2024" },
    { label: "Status", value: "Identity in use, site since rebuilt by others" },
  ],
  caption: "The homepage as I delivered it in 2024, not the clinic's current site.",
  stats: [
    { value: "5", label: "patient interviews, plus questions collected on Instagram" },
    { value: "8", label: "gaps found on the old homepage" },
    { value: "3", label: "versions of the logo, still in use" },
  ],
};

const THEMES = [
  {
    title: "Insurance, price, payment",
    text: "The first questions. They needed a visible place, not a buried paragraph.",
  },
  {
    title: "Technique and credentials",
    text: "Patients wanted proof they were looking at the right surgeon.",
  },
  {
    title: "How a first visit works",
    text: "People read blogs and posts before booking. They wanted risks, recovery, and the steps.",
  },
];

const FEEDBACK = [
  { src: "/assets/portfolio/2025/08/Feedback-Insurance-1.png", text: "Insurance" },
  { src: "/assets/portfolio/2025/08/Feedback-Prices-768x726.png", text: "Prices" },
  { src: "/assets/portfolio/2025/08/Feedback-Information-1-768x726.png", text: "Information" },
  { src: "/assets/portfolio/2025/08/Feedback-Others-768x722.png", text: "Other questions" },
];

const WIREFRAMES = [
  { src: "/assets/portfolio/2025/12/Wireframe-Agendar-consulta.png", text: "Booking" },
  { src: "/assets/portfolio/2025/12/Wireframe-Procedure-2.png", text: "Procedure detail" },
  { src: "/assets/portfolio/2025/12/Wireframe-Landing-Page-1.png", text: "Landing page" },
];

const HOME_BULLETS = [
  {
    id: 1,
    x: "70.40%",
    y: "49.79%",
    title: "Learn more button",
    description: 'The "learn more" button opens the doctor page and his technique.',
  },
  {
    id: 2,
    x: "11.33%",
    y: "66.18%",
    title: "Popular procedures",
    description: "Popular procedures sit on the homepage with photos, so they are easier to find.",
  },
  {
    id: 3,
    x: "56.48%",
    y: "88.55%",
    title: "Consultation information",
    description:
      "A homepage block points to the first consultation, a step patients asked about in interviews.",
  },
];

const VISIT_BULLETS = [
  {
    id: 1,
    x: "7.50%",
    y: "7.82%",
    title: "Breadcrumbs navigation",
    description: "Breadcrumbs keep the path visible on inner pages.",
  },
  {
    id: 2,
    x: "50.50%",
    y: "65.61%",
    title: "Step-by-step timeline",
    description: "A short timeline walks through the first consultation.",
  },
];

const MOBILE_SCREENS = [
  {
    src: "/assets/portfolio/2025/09/doctor-mobile-01.png",
    alt: "Mobile homepage of the redesigned plastic surgeon website",
  },
  {
    src: "/assets/portfolio/2025/09/doctor-mobile-02.png",
    alt: "Mobile surgeries page with procedures grouped by category",
  },
  {
    src: "/assets/portfolio/2025/09/doctor-mobile-03.png",
    alt: "Mobile first-consultation page with the step-by-step timeline",
  },
  {
    src: "/assets/portfolio/2025/09/doctor-mobile-04.png",
    alt: "Mobile page showing other regions and the new clinic location",
  },
  {
    src: "/assets/portfolio/2025/09/doctor-mobile-05.png",
    alt: "Mobile post-operative care page",
  },
];

const PALETTE = ["#092C4C", "#095399", "#CE8000", "#E0E0E0", "#F9F9F9"];

export default function DoctorCase() {
  return (
    <>
      <style>{caseCss}</style>

      <main id="main" className="page">
        <div className="page-inner">
          <CaseOpening
            {...OPENING}
            media={<ProjectMedia project={project} />}
            role={
              <p>
                I led the project from patient research to the WordPress build, including the logo,
                the style guide, and the interface. Leticia Magri collaborated on the palette.
              </p>
            }
          />

          <CaseNav sections={CASE_SECTIONS} />

          <CaseSection id="research" label="Research">
            <div className="case-section-body">
              <h3 className="case-subsection-title">The same doubts, from two sources</h3>
              <p>
                A stakeholder interview set the clinic&apos;s priorities. Then I interviewed five
                patients and, with the social media team, collected questions from Instagram. The
                same themes came up in both.
              </p>
            </div>
            <div className="research-full research-grid">
              {THEMES.map(({ title, text }) => (
                <div key={title}>
                  <h3 className="research-title">{title}</h3>
                  <p className="research-text">{text}</p>
                </div>
              ))}
            </div>
            <div className="research-full doctor-feedback">
              {FEEDBACK.map(({ src, text }) => (
                <Figure
                  key={src}
                  src={src}
                  alt={`Patient questions, in Portuguese: ${text}`}
                  zoom
                  caption={{ text }}
                />
              ))}
            </div>
          </CaseSection>

          <CaseSection id="evaluation" label="Old and new">
            <div className="case-section-body">
              <h3 className="case-subsection-title">The gaps became pages</h3>
              <p>
                I checked the old homepage against those questions. There was no FAQ and no clinic
                address. The list of surgeries was hard to scan, the doctor&apos;s technique was
                easy to miss, and nothing linked to his page.
              </p>
            </div>
            <Compare
              ratio="4 / 5"
              before={{
                src: "/assets/portfolio/2025/08/doctor-evaluation.webp",
                alt: "The previous homepage of the clinic",
                text: "The previous homepage. Select it to see the full page.",
              }}
              after={{
                src: "/assets/portfolio/2025/09/doctor-redesign-home.webp",
                alt: "The redesigned homepage, with the doctor, popular procedures, and the first consultation",
                text: "The homepage I delivered: the doctor, popular procedures, and the first visit.",
              }}
            />
          </CaseSection>

          <CaseSection id="ia" label="Structure">
            <div className="case-section-body">
              <h3 className="case-subsection-title">From a question to a page</h3>
              <p>
                Patients move from a general interest to a procedure, then to how a first visit
                works, then to contact. I drew the pages in that order before any color or type.
              </p>
            </div>
            <div className="research-full">
              <Figure
                src="/assets/portfolio/2025/12/IA-image.png"
                alt="Information architecture diagram for the redesigned website"
                zoom
              />
            </div>
            <div className="research-full case-wireframes-grid">
              {WIREFRAMES.map(({ src, text }) => (
                <Figure key={src} src={src} alt={`Wireframe: ${text}`} zoom caption={{ text }} />
              ))}
            </div>
          </CaseSection>

          <CaseSection id="the-mark" label="Identity">
            <div className="case-section-body">
              <h3 className="case-subsection-title">A color he already had</h3>
              <p>
                He had used the same blue since medical school, on instruments and coats, and asked
                to keep it. A lighter blue marks interactive states and amber marks calls to action.
              </p>
              <div className="mark-swatches">
                {PALETTE.map((hex) => (
                  <div className="mark-swatch" key={hex}>
                    <span
                      className="mark-swatch-chip"
                      style={{ background: hex }}
                      aria-hidden="true"
                    />
                    <span className="mark-swatch-hex">{hex}</span>
                  </div>
                ))}
              </div>
              <p>
                I drew the HA monogram in one stroke, like the signature patients see on every
                prescription. A style guide recorded spacing, type, color, and components, so pages
                could be added after handoff.
              </p>
            </div>
            <div className="research-full doctor-identity">
              <div className="doctor-identity__logos">
                <img
                  src="/assets/portfolio/2025/12/helio-logo-vertical.svg"
                  alt="The monogram above the doctor's full name"
                  loading="lazy"
                  decoding="async"
                  width="339"
                  height="170"
                />
                <img
                  src="/assets/portfolio/2025/12/helio-logo-horizontal.svg"
                  alt="The monogram beside the doctor's full name"
                  loading="lazy"
                  decoding="async"
                  width="581"
                  height="125"
                />
              </div>
              <Figure
                src="/assets/portfolio/2025/09/Logobags-image.png"
                alt="The logo on fabric bags given to patients"
                caption={{ text: "The bags patients take home." }}
              />
            </div>
          </CaseSection>

          <CaseSection id="the-redesign" label="Pages">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Pages as delivered</h3>
              <p>
                Beyond the homepage and the first visit, I designed an FAQ grouped by the research
                themes, surgeries grouped by category with images, and a short timeline of the new
                clinic, which the doctor asked for.
              </p>
            </div>
            <div className="research-full">
              <AnnotatedMockup
                src="/assets/portfolio/2025/09/doctor-redesign-home.webp"
                alt="Redesigned homepage annotated with three design decisions"
                width="912"
                height="1940"
                bullets={HOME_BULLETS}
                mapId="redesign-home"
                crop={{ start: 0.278, span: 0.652 }}
                observe="The homepage."
              />
            </div>
            <div className="research-full">
              <AnnotatedMockup
                src="/assets/portfolio/2025/09/doctor-consultation.webp"
                alt="Redesigned first-consultation page annotated with two design decisions"
                width="1366"
                height="1712"
                bullets={VISIT_BULLETS}
                mapId="consultation"
                crop={{ start: 0, span: 0.87 }}
                observe="The first consultation."
              />
            </div>
            <div className="research-full">
              <SnapGallery
                label="Mobile screens"
                items={MOBILE_SCREENS}
                className="ms-snap--exported ms-snap--large"
              />
            </div>
          </CaseSection>

          <CaseSection id="outcome" label="Outcome">
            <div className="case-section-body">
              <p>
                The logo and palette are still on the clinic, the prescription pad, the bags, and
                Instagram. When the practice added Estética to its name, I extended the logo without
                redrawing the mark. The WordPress site was later rebuilt by others, and there are no
                UX or sales numbers from after the launch.
              </p>
            </div>
          </CaseSection>

          <CaseClosing id="doctor">
            The site was later rebuilt by others. What stayed is the identity, and it started from a
            color he already wore.
          </CaseClosing>
        </div>
      </main>
    </>
  );
}
