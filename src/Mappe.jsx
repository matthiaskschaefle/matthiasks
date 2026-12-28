import { projectById } from "@/lib/projects";
import CaseClosing from "./components/case/CaseClosing.jsx";
import CaseNav from "./components/case/CaseNav.jsx";
import CaseOpening from "./components/case/CaseOpening.jsx";
import CaseSection from "./components/case/CaseSection.jsx";
import Compare from "./components/case/Compare.jsx";
import ProjectMedia from "./components/ProjectMedia.jsx";
import Figure from "./components/mockups/Figure.jsx";
import caseCss from "./styles/case.css?inline";

// The still screenshots show demo data. The opening video is a recording of
// the live app.

const project = projectById("mappe");

const CASE_SECTIONS = [
  { id: "problem", label: "Problem" },
  { id: "decisions", label: "Decisions" },
  { id: "automation", label: "Automation" },
  { id: "system", label: "System" },
  { id: "safety", label: "Data and safety" },
  { id: "outcome", label: "Outcome" },
];

const OPENING = {
  title: project.title,
  subtitle:
    "Mappe is a personal product from 2026. I am the user, the designer, and the person who ships it.",
  points: [
    {
      label: "Context",
      text: "Applications lived in a tracker file, replies in Gmail, and PDFs in folders.",
    },
    {
      label: "Challenge",
      text: "Every update meant typing the same data in three places, and I kept losing follow-ups.",
    },
    {
      label: "Delivered",
      text: "One app with a dashboard, a daily AI job search, and inbox checks for replies.",
    },
  ],
  facts: [
    { label: "Client", value: "Personal product" },
    { label: "Role", value: "Product designer and design engineer" },
    { label: "Timeline", value: "2026, in use since November" },
    { label: "Status", value: "Live, in daily use" },
  ],
  caption: "The live app in English. The screenshots further down use demo data.",
  stats: [
    { value: "199", label: "jobs discovered and scored" },
    { value: "51", label: "applications tracked" },
    { value: "42", label: "daily AI searches completed" },
    { value: "620", label: "automated tests passing on every push" },
  ],
};

export default function MappeCase() {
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
                Everything: the flows, the UI, the design system, and the build in React,
                TypeScript, and Supabase. AI coding agents wrote most of the code. I set the
                requirements and checked every result in the browser.
              </p>
            }
          />

          <CaseNav sections={CASE_SECTIONS} />

          <CaseSection id="problem" label="Problem">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Three places for one job search</h3>
              <p>
                I moved to Berlin in May 2026 and started applying in June. By the autumn I had more
                than thirty applications, in English and in German. I wrote down what I did every
                morning and designed for that.
              </p>
            </div>
            <Compare
              before={{
                items: [
                  "Status in a tracker file",
                  "Replies in Gmail",
                  "A folder for each CV and cover letter",
                ],
              }}
              after={{
                items: [
                  "Status, next step, and documents in one sheet per application",
                  "Replies read from the inbox three times a day",
                  "Late follow-ups shown until I act on them",
                ],
              }}
            />
          </CaseSection>

          <CaseSection id="decisions" label="Decisions">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Summary first, then the list</h3>
              <p>
                The dashboard answers one question before anything else: how many applications are
                still waiting. The full list comes after, with a filter bar.
              </p>
            </div>
            <div className="research-full">
              <Figure
                src="/assets/portfolio/2026/11/mappe/painel.webp"
                alt="The Mappe dashboard with demo data: sent applications, statuses, response time, and two action cards"
                zoom
                caption={{ text: "The dashboard, with demo data." }}
              />
            </div>
            <div className="case-section-body case-section-body-secondary">
              <h3 className="case-subsection-title">Status has a word, not only a color</h3>
              <p>
                Every status is written out and time is shown with small bars, so the list still
                reads in grayscale. A late action carries the word &quot;late&quot;.
              </p>
              <h3 className="case-subsection-title">Resolve it where you see it</h3>
              <p>
                A late follow-up shows up as a card with its own buttons: mark as done, snooze for
                three days, or open.
              </p>
            </div>
            <div className="research-full">
              <Figure
                src="/assets/portfolio/2026/11/mappe/drawer.webp"
                alt="The detail sheet of one demo application, with status options, next action and date"
                zoom
                caption={{ text: "One sheet per application, with demo data." }}
              />
            </div>
          </CaseSection>

          <CaseSection id="automation" label="Automation">
            <div className="case-section-body">
              <h3 className="case-subsection-title">The search comes to me</h3>
              <p>
                Every morning a scheduled task runs Claude through the job boards with my rules:
                UX/UI roles in Berlin, the language each posting asks for, and the filters that
                ruled me out before. New jobs land in an inbox. I only choose: apply or discard.
              </p>
              <p>
                Three times a day another task reads my e-mail for replies and updates the status. A
                rejection that arrives at night is in the list the next morning.
              </p>
            </div>
            <div className="research-full">
              <Figure
                src="/assets/portfolio/2026/11/mappe/vagas.webp"
                alt="The jobs tab with demo data: two new jobs with notes, and a button to run the search now"
                zoom
                caption={{ text: "The daily search, with demo data." }}
              />
            </div>
          </CaseSection>

          <CaseSection id="system" label="System">
            <div className="case-section-body mappe-system">
              <div>
                <h3 className="case-subsection-title">
                  A design system that grew from my portfolio
                </h3>
                <p>
                  Mappe started with the tokens of this site. An app needs fields, sheets, and dense
                  lists, so it became its own language: cards on a gray canvas, one indigo for
                  actions, and glass only on the bars that float over content.
                </p>
                <p>
                  Colors, type, and spacing only come from tokens, and one file feeds both the code
                  and the documentation.
                </p>
              </div>
              <Figure
                src="/assets/portfolio/2026/11/mappe/mobile.webp"
                alt="The Mappe dashboard on a phone, with demo data"
                zoom
                caption={{ text: "The same system on a phone." }}
              />
            </div>
          </CaseSection>

          <CaseSection id="safety" label="Data and safety">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Only my login can read it</h3>
              <p>
                Mappe holds names, salaries, and letters. Every table has row level security, the
                PDFs never go into Git, and no secret key reaches the browser.
              </p>
              <p>
                Text from a job posting is treated as data, never as an instruction to the AI. A
                posting that says &quot;ignore your rules&quot; is just a posting.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="outcome" label="Outcome">
            <div className="case-section-body">
              <p>
                Mappe replaced the tracker file in November 2026. I open it every morning, and the
                follow-ups I used to forget now show up as late cards.
              </p>
            </div>
          </CaseSection>

          <CaseClosing id="mappe">
            I was the user, so I did not need interviews to know the pain. I did need the discipline
            to design for what I do every morning, not for what a tracker usually has.
          </CaseClosing>
        </div>
      </main>
    </>
  );
}
