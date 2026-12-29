import { projectById } from "@/lib/projects";
import CaseClosing from "./components/case/CaseClosing.jsx";
import CaseNav from "./components/case/CaseNav.jsx";
import CaseOpening from "./components/case/CaseOpening.jsx";
import CaseSection from "./components/case/CaseSection.jsx";
import Compare from "./components/case/Compare.jsx";
import ClipVideo from "./components/ClipVideo.jsx";
import ProjectMedia from "./components/ProjectMedia.jsx";
import Figure from "./components/mockups/Figure.jsx";
import caseCss from "./styles/case.css?inline";

// Brand identity for a coffee shop that has not opened yet. The symbol options came
// from an AI image tool and the mockups are AI images: both are said on the page.

const project = projectById("artesano");

const CASE_SECTIONS = [
  { id: "starting-point", label: "Starting point" },
  { id: "dropped", label: "What I dropped" },
  { id: "mark", label: "The mark" },
  { id: "system", label: "System" },
  { id: "review", label: "Review" },
  { id: "outcome", label: "Outcome" },
];

const OPENING = {
  title: project.title,
  subtitle:
    "Artesano Cafeteria is the new coffee shop of a bakery in Minas Gerais, Brazil. This was my first logo project.",
  points: [
    {
      label: "Context",
      text: "The logo only existed as a JPG, and a print shop could not use it.",
    },
    {
      label: "Challenge",
      text: "Keep the bakery and the coffee in one symbol that still reads at small sizes.",
    },
    {
      label: "Delivered",
      text: "A new mark in four versions, a two-color system, and a 14-page brand guide.",
    },
  ],
  facts: [
    { label: "Client", value: "Artesano Cafeteria" },
    { label: "Role", value: "Brand designer" },
    { label: "Timeline", value: "October 2026" },
    { label: "Status", value: "Approved, shop not open yet" },
  ],
  caption:
    "The ordering app I am building for the same shop: tables, kitchen queue, and stock. In progress, shown with demo data.",
  stats: [
    { value: "1 day", label: "from the brief to the client's approval" },
    { value: "4", label: "logo versions: main, white, black, and symbol" },
    { value: "14", label: "pages in the brand guide" },
    { value: "2", label: "colors, so it also prints in one" },
  ],
};

export default function ArtesanoCase() {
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
                I ran the project on my own. I generated symbol options with an AI image tool, chose
                one, and finished the logo, the guide, and the presentation film by hand in Figma.
              </p>
            }
          />

          <CaseNav sections={CASE_SECTIONS} />

          <CaseSection id="starting-point" label="Starting point">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Three JPGs, one color, one typeface</h3>
              <p>
                The client sent three JPG versions of the old seal, a steaming cup with two wheat
                stalks, and two rules: the brown of the logo and the typeface Garamond. A vector
                file that came later looked like an automatic trace of the same JPG.
              </p>
              <p>
                There was no formal research. I worked from the old logo and the visual languages
                common in specialty coffee shops.
              </p>
            </div>
            <Compare
              before={{
                items: [
                  "Jagged edges",
                  "A checkerboard drawn into the image as a fake transparent background",
                  "Wheat that turned into a smudge below a few centimeters",
                ],
              }}
              after={{
                items: [
                  "Clean vector outlines",
                  "Transparent PNGs at 2048 px and SVGs",
                  "Four versions, one of them the symbol alone",
                ],
              }}
            />
          </CaseSection>

          <CaseSection id="dropped" label="What I dropped">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Cleaning up was not enough</h3>
              <p>
                The first round, done with Claude, redrew the old seal as a clean vector. It was
                tidier and still looked like the old logo. The shop was new, with no history to
                keep, so I asked for more modern options.
              </p>
              <p>
                Four directions followed, drawn in code: wheat steam, editorial, arch, and stamp. I
                rejected all four, because they did not look like real logos. Generating options in
                an image tool and finishing one by hand worked better.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="mark" label="The mark">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Wheat, a cup, and three arcs</h3>
              <p>
                I chose the option that kept the idea of the old logo: bakery and coffee in a single
                symbol. I finished it in Figma and set ARTESANO in the client&apos;s Garamond,
                converted to outlines so it does not depend on the print shop&apos;s fonts.
              </p>
            </div>
            <div className="research-full">
              <div className="mg-pair">
                <Figure
                  src="/assets/portfolio/2026/10/artesano/logo-principal.webp"
                  alt="The Artesano logo in coffee brown on white: wheat, a steaming cup, arcs, and the name in Garamond"
                  zoom
                  caption={{ text: "Main version." }}
                />
                <Figure
                  src="/assets/portfolio/2026/10/artesano/logo-negativa.webp"
                  alt="The Artesano logo in white on coffee brown"
                  zoom
                  caption={{ text: "White on coffee brown." }}
                />
              </div>
            </div>
          </CaseSection>

          <CaseSection id="system" label="System">
            <div className="case-section-body">
              <h3 className="case-subsection-title">Few parts, clear rules</h3>
              <p>
                Coffee brown and white, so the logo prints in one color on a stamp or on kraft
                paper. Montserrat carries the word CAFETERIA and short labels. The guide sets clear
                space, minimum sizes, and four things never to do.
              </p>
            </div>
            <figure className="research-full case-film">
              <div className="case-film__frame">
                <ClipVideo
                  src="/media/artesano-film.mp4"
                  start={14.6}
                  end={40.2}
                  still="/media/artesano-film-poster.jpg"
                  alt="The Artesano mark, its versions, the two colors, the type, and AI mockups of cups and a pie box"
                />
              </div>
              <figcaption className="case-gallery-hint">
                The mark, the palette, the type, and the applications, which are AI mockups.
              </figcaption>
            </figure>
            <div className="research-full">
              <div className="mg-pair">
                <Figure
                  src="/assets/portfolio/2026/10/artesano/guia-paleta.webp"
                  alt="Brand guide page: coffee brown #3D2B29 and white"
                  zoom
                  caption={{ text: "The palette page of the guide, in Portuguese." }}
                />
                <Figure
                  src="/assets/portfolio/2026/10/artesano/mockup-copos.webp"
                  alt="AI mockup of two takeaway cups with the Artesano logo, one white and one brown"
                  zoom
                  caption={{ text: "Mockup made with AI, not a real product." }}
                />
              </div>
            </div>
          </CaseSection>

          <CaseSection id="review" label="Review">
            <div className="case-section-body">
              <h3 className="case-subsection-title">What the final check found</h3>
              <p>
                Before handing over, a technical review with Claude checked every file. It found a
                real problem: at the 45 mm minimum the guide gives, the letters of CAFETERIA end up
                about 1 mm tall. That went on the list for version 1.1, with a short version, a
                horizontal version, a vector PDF, and a CMYK value tested on paper.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="outcome" label="Outcome">
            <div className="case-section-body">
              <p>
                The client approved the identity on October 3, 2026, one day after the brief. The
                delivery had the logo files, the brand guide as a PDF with an editable Figma file, a
                presentation film, and three mockups. The shop has not opened yet, so there are no
                real applications or numbers to show.
              </p>
            </div>
          </CaseSection>

          <CaseClosing id="artesano">
            At its minimum size, the smallest letters of the mark are about 1 mm tall. Next time I
            test small sizes and print early, not at the end.
          </CaseClosing>
        </div>
      </main>
    </>
  );
}
