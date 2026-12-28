import { projectById } from "@/lib/projects";
import CaseClosing from "./components/case/CaseClosing.jsx";
import CaseNav from "./components/case/CaseNav.jsx";
import CaseOpening from "./components/case/CaseOpening.jsx";
import CaseSection from "./components/case/CaseSection.jsx";
import ProjectMedia from "./components/ProjectMedia.jsx";
import BeforeAfter from "./components/mockups/BeforeAfter.jsx";
import Figure from "./components/mockups/Figure.jsx";
import caseCss from "./styles/case.css?inline";

const project = projectById("delivery");

const CASE_SECTIONS = [
  { id: "research", label: "Research" },
  { id: "process", label: "Process" },
  { id: "solutions", label: "Solutions" },
  { id: "results", label: "Results" },
  { id: "reflections", label: "Reflections" },
];

const OPENING = {
  title: project.title,
  subtitle:
    "A redesign of the confirmation flow in the internal app of a regional delivery company in Brazil, inside the screens drivers already used.",
  points: [
    {
      label: "Context",
      text: "Customers disputed paid deliveries, and the records were too thin to settle the claim.",
    },
    {
      label: "Challenge",
      text: "Close the gaps without new screens or retraining, at 80 to 130 stops a day.",
    },
    {
      label: "Delivered",
      text: "Prefilled data, receiver options that match real deliveries, and photo checks at capture.",
    },
  ],
  facts: [
    { label: "Client", value: "Delivery company under NDA, via Vulpes Studio" },
    { label: "Role", value: "UX/UI designer, field research lead" },
    { label: "Timeline", value: "2025, about three weeks to handoff" },
    { label: "Status", value: "Live in production" },
  ],
  caption: "The redesigned flow in a prototype with invented data.",
  stats: [
    { value: "7 to 8 s", label: "faster per stop" },
    { value: "2", label: "fewer taps per stop" },
    { value: "98%", label: "record compliance, up from 92%" },
  ],
};

const OBSERVATIONS = [
  {
    title: "Retyping what the system already knew",
    text: "Drivers entered document numbers, names, and recurring notes the system already had.",
  },
  {
    title: "No option for how deliveries happen",
    text: "In commercial buildings, packages almost always go to a coworker or a security guard. The app had no field for that.",
  },
  {
    title: "Photos accepted regardless of quality",
    text: "Dark, blurry, or off-angle shots passed. The proof depended on the driver's attention at that moment.",
  },
];

const QUOTES = [
  {
    text: "In stores it's almost always a coworker who receives the package, but there's no option for that in the app.",
    author: "Driver, 1 year of experience",
  },
  {
    text: "If the system already has the ID number, why do I need to type it again?",
    author: "Driver, 3 years of experience",
  },
];

const WIREFRAMES = [
  { src: "/assets/portfolio/2026/03/Mockup-01-Route-List.png", text: "Route list" },
  { src: "/assets/portfolio/2026/03/Mockup-02-Receiver-Modal.png", text: "Order details" },
  { src: "/assets/portfolio/2026/03/Mockup-03-Confirmation-Form.png", text: "Confirmation" },
];

export default function DeliveryCase() {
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
                I led the field sessions and designed the receiver confirmation flow: observations,
                driver interviews, wireframes, and the final UI for confirmation and photo capture.
                Research planning, priorities, and the final direction were shared with one other
                designer and the client&apos;s operations lead.
              </p>
            }
            note="The app name and visual identity were changed to comply with a non-disclosure agreement, and the data on the screens is invented."
          />

          <CaseNav sections={CASE_SECTIONS} />

          <CaseSection id="research" label="Research">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Two days on active routes</h3>
              <p>
                I rode along with five drivers. We watched the app at each door without directing
                them, then talked after each route.
              </p>
            </div>
            <div className="research-full">
              <Figure
                src="/assets/portfolio/2026/04/IMG-20260328-WA0013.jpg"
                alt="A package with its shipping label and a phone during field research"
                caption={{ text: "Field observation on a driver's route." }}
              />
            </div>
            <div className="quote-band">
              <div className="quote-band-grid">
                {QUOTES.map((quote) => (
                  <figure className="quote-band-item" key={quote.author}>
                    <blockquote className="quote-band-text">{quote.text}</blockquote>
                    <figcaption className="quote-band-author">{quote.author}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className="research-full research-grid">
              {OBSERVATIONS.map(({ title, text }) => (
                <div key={title}>
                  <h3 className="research-title">{title}</h3>
                  <p className="research-text">{text}</p>
                </div>
              ))}
            </div>
            <div className="case-section-body case-section-body-secondary">
              <p>
                One principle came out of it: confirmation should replace entry. The interface was
                asking people to do work the app could do.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="process" label="Process">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Back to the drivers with wireframes</h3>
              <p>
                This was an informal check, not a usability test. Most of the direction held. One
                gap showed up: when nobody is home, packages go to the mailbox, the door, or
                building security. We added a second group of options for those deliveries.
              </p>
            </div>
            <div className="research-full wireframe-grid">
              {WIREFRAMES.map(({ src, text }) => (
                <Figure key={src} src={src} alt={`Wireframe: ${text}`} caption={{ text }} />
              ))}
            </div>
            <div className="case-section-body case-section-body-secondary">
              <h3 className="case-subsection-title">Two directions we dropped</h3>
              <p>
                <strong>One button per situation.</strong> It sounded thorough, but every extra
                option is one more thing to scan at the door.
              </p>
              <p>
                <strong>A separate flow per receiver group.</strong> Simpler in isolation, but it
                broke the sequence drivers knew by heart. One modal with two labeled groups kept it.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="solutions" label="Solutions">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Three changes on the same screens</h3>
              <p>Labels are in Portuguese. Select a screen to enlarge it.</p>
            </div>
            <div className="research-full delivery-pairs">
              <BeforeAfter
                focus="top"
                zoom
                title="Data that fills itself in"
                description="Observation: drivers retyped names and IDs the system already had. Decision: the fields arrive filled from the route data, and one tap confirms them. Evidence: 7 to 8 seconds faster per stop in the pilot."
                before={{
                  src: "/assets/portfolio/2026/04/Mockup-01-Delivery-Proof-Wire.png",
                  alt: "Before: empty receiver name and document fields on the confirmation screen",
                }}
                after={{
                  src: "/assets/portfolio/2026/04/Mockup-01-Delivery-Proof.png",
                  alt: "After: receiver name and document number filled from route data",
                }}
              />
              <BeforeAfter
                zoom
                title="Receiver options that match real deliveries"
                description="Observation: drivers wrote free text when a coworker or a guard received the package. Decision: a short set of options in two groups, attended and unattended. Evidence: field quotes and the wireframe check. How often each option was used was not measured."
                before={{
                  src: "/assets/portfolio/2026/04/Mockup-02-Modal-Wire.png",
                  alt: "Before: wireframe of attended receiver options without an unattended group",
                }}
                after={{
                  src: "/assets/portfolio/2026/04/Mockup-02-Modal.png",
                  alt: "After: receiver options grouped into attended and unattended deliveries",
                }}
              />
              <BeforeAfter
                focus="bottom"
                zoom
                title="Photo feedback before the driver leaves"
                description="Observation: dark, blurry, or off-angle photos were accepted. Decision: missing or poor photos turn red before the delivery can finish. Evidence: record compliance went from 92% to 98% in the pilot."
                before={{
                  src: "/assets/portfolio/2026/04/Mockup-03-Proof-of-Delivery-Wire.png",
                  alt: "Before: photo slots with no quality warning",
                }}
                after={{
                  src: "/assets/portfolio/2026/04/Mockup-03-Proof-of-Delivery.png",
                  alt: "After: missing photo labels shown in red on the confirmation screen",
                }}
              />
            </div>
            <div className="research-full">
              <a
                className="btn btn--secondary btn--lg"
                href="https://www.figma.com/proto/9EZDFZqXsv48JWYctCQnvx/ReDesign-Delivery?node-id=16-12&p=f&m=draw&scaling=scale-down&content-scaling=fixed&starting-point-node-id=16%3A12&page-id=0%3A1&t=18dSu0uiezoT5rJm-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the Figma prototype
                <span className="ms-visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </CaseSection>

          <CaseSection id="results" label="Results">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Measured with 12 drivers over three weeks</h3>
              <p>
                At 100 stops, 7 to 8 seconds each add up to about 12 to 13 minutes. That is an
                estimate from the average, not a measured route.
              </p>
              <p>
                Compliance covers completed fields, photos of the package and the residence, and
                correct photo metadata, among other criteria. The scoring method is not documented
                here.
              </p>
              <h3 className="case-subsection-title">What this does not prove</h3>
              <p>
                The redesign went into production after the pilot. I no longer work with the
                company, so the numbers here stop at those three weeks. The 30 to 40% fewer disputes
                we projected remain a projection, not a measured drop.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="reflections" label="Reflections">
            <div className="case-section-body">
              <h3 className="case-subsection-title">What I would do differently</h3>
              <p>
                I would protect time for at least one structured usability session before high
                fidelity. The informal check caught the unattended deliveries, but it was not
                designed to catch every edge case.
              </p>
            </div>
          </CaseSection>

          <CaseClosing id="delivery">
            The dispute reports showed a records problem. Riding along showed where it came from.
          </CaseClosing>
        </div>
      </main>
    </>
  );
}
