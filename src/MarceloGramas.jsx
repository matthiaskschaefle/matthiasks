import { projectById } from "@/lib/projects";
import CaseClosing from "./components/case/CaseClosing.jsx";
import CaseNav from "./components/case/CaseNav.jsx";
import CaseOpening from "./components/case/CaseOpening.jsx";
import CaseSection from "./components/case/CaseSection.jsx";
import Compare from "./components/case/Compare.jsx";
import ClipVideo from "./components/ClipVideo.jsx";
import ProjectMedia from "./components/ProjectMedia.jsx";
import AnnotatedMockup from "./components/mockups/AnnotatedMockup.jsx";
import Figure from "./components/mockups/Figure.jsx";
import VideoFigure from "./components/mockups/VideoFigure.jsx";
import caseCss from "./styles/case.css?inline";

const project = projectById("marcelo");

const CASE_SECTIONS = [
  { id: "brief", label: "Brief" },
  { id: "research", label: "Research" },
  { id: "structure", label: "Structure" },
  { id: "decisions", label: "Decisions" },
  { id: "first-screen", label: "First screen" },
  { id: "quote-flow", label: "Quote flow" },
  { id: "system", label: "System" },
  { id: "outcome", label: "Outcome" },
];

const OPENING = {
  title: project.title,
  subtitle:
    "Marcelo Gramas plants lawns and builds gardens in Minas Gerais, Brazil. I designed the site around what clients needed to see before asking for a quote.",
  points: [
    {
      label: "Context",
      text: "Active since 1996, with no website. New work came through referrals and Instagram.",
    },
    {
      label: "Challenge",
      text: "Clients decide in different ways: on price, on trust, or through a public tender.",
    },
    {
      label: "Delivered",
      text: "Research, visual identity, design system, and a live site with a guided quote form.",
    },
  ],
  facts: [
    { label: "Client", value: "Marcelo Gramas, landscaping" },
    { label: "Role", value: "UX/UI and brand designer" },
    { label: "Timeline", value: "Launched October 14, 2026" },
    { label: "Status", value: "Live in production" },
  ],
  caption: "The live site, in Portuguese. The cover image is a labeled AI visualization.",
  stats: [
    { value: "13+", label: "paid jobs closed since launch" },
    { value: "R$ 30k+", label: "in paid work since October 2026" },
    { value: "4", label: "client interviews" },
    { value: "2", label: "assumptions the interviews corrected" },
  ],
};

// Four anonymous interviews (research/entrevista-01 to 04 in the project repo).
const INTERVIEWS = [
  { who: "Homeowner, finished house, large lawn", decided: "Price" },
  {
    who: "Public buyer, city square",
    decided: "Public tender, company tax ID (CNPJ), lowest price per m²",
  },
  {
    who: "Professional on a high-end build",
    decided: "Trust over price; deadline tied to move-in",
  },
  {
    who: "Professional on a high-end project, landscaping planned with the architecture",
    decided: "Referral from another construction professional; full scope",
  },
];

const FINDINGS = [
  {
    title: "Everyone asked to see real work",
    text: "All four wanted finished jobs. The two on high-end builds asked for more: comparable jobs, finishing details, before and after.",
  },
  {
    title: "Price matters by segment",
    text: "I had assumed price decided. It did for the large lawn and the public square. On the high-end builds, trust and quality weighed more.",
  },
  {
    title: "The channel depends on the client",
    text: "I had assumed WhatsApp was the only channel. It works for homes, because it carries photos and sizes. One person preferred a form, and the public buyer went through a formal process.",
  },
];

// The live routes of the site, and the question each page is there to answer.
const SITE_PAGES = [
  {
    name: "Services",
    route: "/servicos",
    question: "What do they do, and how are price and schedule set?",
  },
  {
    name: "Projects",
    route: "/portfolio",
    question: "Have they done a job like mine?",
    child: { name: "Project detail", route: "five job pages" },
  },
  {
    name: "Company",
    route: "/empresa",
    question: "Can I trust them with this?",
    child: { name: "Formal contact", route: "for public buyers" },
  },
  {
    name: "Quote",
    route: "/orcamento",
    question: "How do I ask, without a long form?",
    child: { name: "WhatsApp message", route: "sent by the client" },
  },
];

const SITE_PATHS = [
  { who: "Homeowner", steps: ["Home", "Projects", "Quote", "WhatsApp"] },
  { who: "Professional on a high-end build", steps: ["Projects", "Services", "WhatsApp"] },
  { who: "Public buyer", steps: ["Company", "Formal contact"] },
];

const DECISIONS = [
  {
    finding: "Everyone asked to see real work",
    decision: "Job photos are real, with two before and after pairs. No stock.",
  },
  {
    finding: "Price weighs differently",
    decision: "Price per m² as a reference, the final number after a site visit.",
  },
  {
    finding: "Different journeys",
    decision: "Three ways to ask: WhatsApp, a guided form, and a formal route for public buyers.",
  },
  {
    finding: "Trust is portfolio, origin, and reputation",
    decision: "Own team since 1996, sod from a named producer, past public works named.",
  },
  {
    finding: "Deadlines worry builders",
    decision: "The services page explains what moves a schedule, without promising dates.",
  },
];

// Hotspot positions were measured on the live page at 1440 px, the capture
// size, as percentages of the full page (6107 px tall).
const HOME_PROOF_BULLETS = [
  {
    id: 1,
    x: "9.00%",
    y: "14.68%",
    title: "Quick request",
    description: "Three fields open WhatsApp with the request already written.",
  },
  {
    id: 2,
    x: "10.50%",
    y: "17.74%",
    title: "Proof under the hero",
    description: "Since 1996, own team, and where the sod comes from.",
  },
  {
    id: 3,
    x: "10.50%",
    y: "21.24%",
    title: "Public works, named",
    description: "Named with the client's permission. Public buyers check a company's standing.",
  },
];

// Services page, 1440 x 4213, cropped to the process and pricing block.
const SERVICES_BULLETS = [
  {
    id: 1,
    x: "10.00%",
    y: "60.80%",
    title: "Schedule after the assessment",
    description: "Builders get the reason, not a promise.",
  },
  {
    id: 2,
    x: "10.00%",
    y: "74.74%",
    title: "Price per m², then a visit",
    description: "The final number waits for the site visit. No price list.",
  },
];

export default function MarceloGramasCase() {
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
                I led the design end to end: interviews, information architecture, logo and visual
                identity, design system, and UI. AI coding agents wrote the code. I set the
                requirements and judged every result in the browser.
              </p>
            }
          />

          <CaseNav sections={CASE_SECTIONS} />

          <CaseSection id="brief" label="Brief">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Thirty years of work, and nowhere to see it</h3>
              <p>
                Some referrals went straight to WhatsApp without seeing a single job. City buyers
                follow another path altogether: a public tender (a <em lang="pt-BR">licitação</em>).
              </p>
              <p>
                The photos came with two limits. Every real shot was vertical, taken on a phone, and
                none showed a garden after it had grown in.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="research" label="Research">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Four interviews corrected two assumptions</h3>
              <p>
                I wrote my hypotheses down first, from AI-drafted personas. Then I interviewed four
                people who had hired this kind of service. They stay anonymous.
              </p>
            </div>

            <div className="research-full">
              <table className="mg-table mg-table--decisions">
                <caption className="ms-visually-hidden">
                  The four interviews: who they were and what decided the hire
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Who</th>
                    <th scope="col">What decided</th>
                  </tr>
                </thead>
                <tbody>
                  {INTERVIEWS.map((row) => (
                    <tr key={row.who}>
                      <td>{row.who}</td>
                      <td>{row.decided}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="research-full">
              <ul className="mg-findings">
                {FINDINGS.map((finding) => (
                  <li key={finding.title}>
                    <h4>{finding.title}</h4>
                    <p>{finding.text}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="case-section-body case-section-body-secondary">
              <p>
                Four interviews show the main patterns, not a general rule. Rural clients were not
                interviewed, so anything about them stays an assumption.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="structure" label="Structure">
            <div className="case-section-body">
              <h3 className="case-subsection-title">
                A short home, and one page for each kind of doubt
              </h3>
              <p>
                One funnel could not serve three kinds of buyer. The home stays short and routes
                people. The depth lives in four pages, each built around one question.
              </p>
            </div>

            <div className="research-full">
              <div className="mg-sitemap">
                <p className="mg-sitemap-root">
                  <strong>Home</strong>
                  <span>Who are they, and what have they done?</span>
                </p>
                <ul className="mg-sitemap-pages">
                  {SITE_PAGES.map((page) => (
                    <li key={page.name}>
                      <h4>{page.name}</h4>
                      <p className="mg-sitemap-route">{page.route}</p>
                      <p>{page.question}</p>
                      {page.child ? (
                        <p className="mg-sitemap-child">
                          <strong>{page.child.name}</strong>
                          <span className="mg-sitemap-route">{page.child.route}</span>
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="research-full">
              <table className="mg-table mg-table--paths">
                <caption className="ms-visually-hidden">
                  The path each kind of buyer is meant to take through the site
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Who</th>
                    <th scope="col">Intended path, not tested yet</th>
                  </tr>
                </thead>
                <tbody>
                  {SITE_PATHS.map((row) => (
                    <tr key={row.who}>
                      <td>{row.who}</td>
                      <td>
                        <ol className="mg-path">
                          {row.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CaseSection>

          <CaseSection id="decisions" label="Decisions">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Every decision points back to a finding</h3>
            </div>

            <div className="research-full">
              <table className="mg-table mg-table--decisions">
                <caption className="ms-visually-hidden">
                  Each research finding and the design decision it led to
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Finding</th>
                    <th scope="col">Decision on the site</th>
                  </tr>
                </thead>
                <tbody>
                  {DECISIONS.map((row) => (
                    <tr key={row.finding}>
                      <td>{row.finding}</td>
                      <td>{row.decision}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="case-section-body case-section-body-secondary">
              <p>
                I left out what similar sites use to build trust: star ratings, client counts,
                testimonials, and brand logos. Nothing like that had been collected here. The space
                holds facts a client can check.
              </p>
            </div>

            <div className="research-full">
              <AnnotatedMockup
                src="/assets/portfolio/2026/10/marcelo-gramas/home-full.webp"
                alt="The homepage, cropped to the quick request form and the proof row, annotated with three decisions"
                width="1440"
                height="6107"
                bullets={HOME_PROOF_BULLETS}
                mapId="marcelo-home-proof"
                crop={{ start: 0.125, span: 0.113 }}
                observe="The homepage under the hero."
              />
            </div>
            <div className="research-full">
              <AnnotatedMockup
                src="/assets/portfolio/2026/10/marcelo-gramas/services-full.webp"
                alt="The services page, cropped to the process and pricing block, annotated with two decisions"
                width="1440"
                height="4213"
                bullets={SERVICES_BULLETS}
                mapId="marcelo-services"
                crop={{ start: 0.584, span: 0.19 }}
                observe="The services page."
              />
            </div>

            <div className="case-section-body case-section-body-secondary">
              <h3 className="case-subsection-title">The proof clients asked for</h3>
              <p>
                Real photos from the team&apos;s own record, taken from different angles. The site
                says so under the pair.
              </p>
            </div>
            <Compare
              narrow
              before={{
                src: "/assets/portfolio/2026/10/marcelo-gramas/backyard-before.webp",
                alt: "A walled backyard of bare packed earth, before the work",
                text: "Bare packed earth.",
              }}
              after={{
                src: "/assets/portfolio/2026/10/marcelo-gramas/backyard-after.webp",
                alt: "The same walled backyard covered in sod, after the work",
                text: "Sod laid wall to wall.",
              }}
            />
          </CaseSection>

          <CaseSection id="first-screen" label="First screen">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Two directions thrown away</h3>
              <p>
                Everyone asked to see real work, so the first image carried the most weight. A real
                photo alone could not do it: every shot was vertical and went soft when cropped
                wide.
              </p>
              <p>
                I built a 3D garden that turned with the scroll, and reverted it: the lawn read flat
                and the palm took over. Then came an idealized landscape. It was attractive, but it
                showed the scale of a park, not his work. The final cover starts from one of his
                real jobs, with the plants grown in.
              </p>
            </div>
            <Compare
              ratio="16 / 10"
              before={{
                src: "/assets/portfolio/2026/10/marcelo-gramas/hero-landscape-rejected.webp",
                alt: "The rejected idealized landscape, generated with AI: rolling hills, a winding stone path, and large planted beds, not a job of the company",
                text: "Idealized landscape, late September. Rejected.",
              }}
              after={{
                src: "/assets/portfolio/2026/10/marcelo-gramas/home-desktop.webp",
                alt: "The shipped homepage hero, an AI visualization made from a real job photo",
                text: "Built on his real job, October. Shipped.",
              }}
            />
            <div className="case-section-body case-section-body-secondary">
              <p>
                The trade-off: the image that opens the site is not a photo, so the footer and the
                alt text call it an AI visualization. Marcelo approved it knowing that. Job photos
                were adjusted with AI for light and color only, and the footer says that too.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="quote-flow" label="Quote flow">
            <div className="case-section-body">
              <h3 className="case-subsection-title">A form that writes the WhatsApp message</h3>
              <p>
                Five questions, and only the type of project and the place are required. The last
                step shows the message before anything leaves the page. The client sends it from
                their own WhatsApp, and nothing is stored.
              </p>
              <p>
                The trade-off: the site cannot count requests. Its messages say they came from the
                site, so Marcelo counts them in WhatsApp.
              </p>
            </div>

            <div className="research-full mg-flow">
              <figure data-no-reveal>
                <div className="mg-flow__desktop">
                  <ClipVideo
                    src="/media/marcelo-case-showcase.mp4"
                    start={10.1}
                    end={14.7}
                    crop={{ scale: 1.38, x: 0.137, y: 0.172 }}
                    still="/media/marcelo-quote-desktop.jpg"
                    alt="The quote form on a desktop browser: type of project, place, condition of the ground, and the written message"
                  />
                </div>
                <figcaption className="case-gallery-hint">
                  The form on desktop, in Portuguese: project, place, ground, then the message.
                </figcaption>
              </figure>
              <VideoFigure
                className="mg-video"
                src="/media/marcelo-quote-flow.mp4"
                poster="/media/marcelo-quote-poster.webp"
                ratio="390 / 844"
                label="The quote form on a phone: five questions, then the written WhatsApp message to review"
                caption={{ text: "Recorded on the live site. Nothing was sent." }}
              />
            </div>
          </CaseSection>

          <CaseSection id="system" label="System">
            <div className="case-section-body">
              <h3 className="case-subsection-title">One set of tokens, in code and in Figma</h3>
              <p>
                The palette is deep green for actions, charcoal for text, ivory for the ground, and
                wood brown for earth. A design critique then consolidated the interface. I counted
                on the built pages:
              </p>
            </div>
            <Compare
              before={{ items: ["29 text size combinations", "13 button variants"] }}
              after={{ items: ["8 text size combinations", "2 button variants"] }}
            />
            <div className="case-section-body case-section-body-secondary">
              <p>
                The same round found a green button on a green background, at a contrast of 1.6:1.
                It became ivory. A test now fails if the tokens in the code and the exported file
                diverge.
              </p>
            </div>

            <div className="research-full">
              <Figure
                src="/assets/portfolio/2026/10/marcelo-gramas/design-system.webp"
                alt="The living design system page: palette with token names, buttons, and the chevron cut from the logo"
                zoom
                caption={{ text: "The design system page renders the site's own components." }}
              />
            </div>

            <div className="case-section-body case-section-body-secondary">
              <h3 className="case-subsection-title">Accessibility</h3>
              <p>
                Every field has a label, the menu closes on Escape and returns focus, and reduced
                motion is respected. Text over the cover measures 8.4:1 at worst for the headline
                and 4.9:1 for the line under it. The labels on the before and after photos still
                need that check, and there has been no screen reader audit yet.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="outcome" label="Outcome">
            <div className="case-section-body">
              <p>
                The site went live on October 14, 2026, on the client&apos;s own domain. Since then,
                13+ paid jobs have closed and paid work from the site has passed R$ 30k. The company
                had no site before, so there is no earlier number to compare with, and the site has
                no analytics by design.
              </p>
              <figure className="mg-quote">
                <blockquote>
                  <p>
                    I want to thank you for the excellent work you did on my company&apos;s website!
                    I was very satisfied with the result and with your professionalism. You can be
                    sure I will recommend your work to others who need this service.
                  </p>
                </blockquote>
                <figcaption>
                  Marcelo, owner of Marcelo Gramas, in a WhatsApp message. Translated from
                  Portuguese.
                </figcaption>
              </figure>
              <h3 className="case-subsection-title">What I would do next</h3>
              <p>
                Test the quote form and the three intended paths with people about to hire this
                service, and interview new clients after the first months.
              </p>
              <p>
                <a
                  className="mg-live-link"
                  href="https://marcelogramas.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit marcelogramas.com.br
                  <span className="ms-visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </CaseSection>

          <CaseClosing id="marcelo">
            I assumed price decided everything and WhatsApp was the only way in. Four interviews
            corrected both.
          </CaseClosing>
        </div>
      </main>
    </>
  );
}
