import { motion } from "framer-motion";
import { fadeUp, gridStagger, sectionStagger, viewport as motionViewport } from "@/lib/animations";
import legalCss from "./styles/legal.css?inline";

const CONTACT_EMAIL = "matthias.k.schaefle@gmail.com";

// A privacidade deste site e um argumento, nao um aviso. Estes tres fatos sao
// o que um recrutador alemao quer ver, entao ganham forma de dado.
const PRIVACY_FACTS = [
  { value: "0", label: "cookies", note: "None are set, so no banner is needed." },
  { value: "0", label: "trackers", note: "No analytics, no pixels, no session recording." },
  {
    value: "0",
    label: "third-party requests",
    note: "Fonts and media are served from this domain.",
  },
];

function LegalSection({ label, children }) {
  return (
    <motion.section
      className="legal-section"
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={motionViewport}
    >
      <h2 className="legal-section-label">{label}</h2>
      <div className="legal-section-body">{children}</div>
    </motion.section>
  );
}

export default function Legal() {
  return (
    <>
      <style>{legalCss}</style>

      <main id="main" className="page">
        <div className="page-inner">
          <motion.header
            className="legal-hero"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <p className="legal-eyebrow">Privacy</p>
            <h1 className="legal-title">What this site does with your data</h1>
            <p className="legal-lead">This site collects nothing.</p>
          </motion.header>

          <LegalSection label="Privacy">
            <h3 className="legal-h3">Nothing to opt out of</h3>
            <motion.div className="legal-facts" variants={gridStagger}>
              {PRIVACY_FACTS.map((fact) => (
                <motion.div className="legal-fact" key={fact.label} variants={fadeUp}>
                  <div className="legal-fact-value">{fact.value}</div>
                  <div className="legal-fact-label">{fact.label}</div>
                  <p className="legal-fact-note">{fact.note}</p>
                </motion.div>
              ))}
            </motion.div>
            <p className="legal-text">
              There is no contact form. If you write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, that email is processed by my
              mail provider for the purpose of answering you, and kept no longer than that
              correspondence requires.
            </p>
            <p className="legal-text">
              The site is served as static files. Standard server logs may record the request, and
              they are not used to build a profile or linked to anything else.
            </p>
            <p className="legal-text">
              Links to LinkedIn, Figma and other external sites are ordinary links. Nothing is sent
              to them until you choose to follow one, and from that point their own policies apply.
            </p>
          </LegalSection>

          <LegalSection label="Your rights">
            <p className="legal-text">
              Under the GDPR you can ask what personal data I hold about you, and ask for it to be
              corrected or deleted. Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              . You also have the right to complain to a supervisory authority.
            </p>
          </LegalSection>

          <LegalSection label="Content">
            <p className="legal-text">
              Case studies are published with the permission of the clients involved. One case is
              covered by a non-disclosure agreement: the client name and visual identity in it have
              been altered, and the screens shown use placeholder data, not real customer records.
            </p>
            <p className="legal-updated">Last updated: September 2026</p>
          </LegalSection>
        </div>
      </main>
    </>
  );
}
