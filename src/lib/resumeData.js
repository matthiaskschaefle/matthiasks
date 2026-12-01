// Fonte unica do curriculo. Consumido pela pagina /resume (src/Resume.jsx) e
// pelo gerador do PDF (branding/resume/capture.mjs). Editar SO aqui: se o
// texto for duplicado num dos dois, a pagina e o PDF divergem sem aviso.
//
// Regras que valem para este arquivo:
// - NDA do case Delivery: nao inventar metrica. A projecao de 30-40% de
//   disputas fica no case, nao neste curriculo.
// - Posicionamento e "UX/UI Designer". Nao usar "Design Engineer".
// - Sem em-dash em texto corrido.
// - DuoPet e projeto educacional. Nao misturar com experiencia profissional.

export const RESUME_PDF_URL = "/assets/portfolio/2026/07/CV_Matthias_Schaefle_2026-07.pdf";

export const resume = {
  name: "Matthias Karl Schaefle",
  role: "UX/UI Designer",

  contact: [
    { label: "Phone", value: "+49 1520 5830511", href: "tel:+4915205830511" },
    {
      label: "Email",
      value: "matthias.k.schaefle@gmail.com",
      href: "mailto:matthias.k.schaefle@gmail.com",
    },
    { label: "Location", value: "Berlin, Germany" },
  ],
  site: { value: "www.matthiasks.com", href: "https://matthiasks.com" },

  intro:
    "UX/UI Designer in Berlin who designs and ships. Paid client work from research to delivered interface, and live front-end in React and TypeScript built with Claude Code.",

  experience: [
    {
      title: "Designer and builder: Mappe",
      kind: "Own product, live",
      period: "2026",
      summary:
        "Job-application tracker I designed and built for my own job search, live on Vercel with a Supabase backend.",
      bullets: [
        "Built in React and TypeScript with Claude Code, on my own design system: tokens in one source file, documented components, spring-based motion.",
        "A scheduled AI agent searches for jobs every day and writes the results into the app.",
      ],
    },
    {
      title: "UX/UI Designer: Marcelo Gramas website",
      kind: "Paid freelance client project",
      period: "2026",
      summary:
        "First website for a landscaping company in Brazil, from client research to a live site.",
      bullets: [
        "Interviewed 4 clients, which corrected 2 of my starting hypotheses. Designed the site structure for three kinds of buyer, the visual identity and logo, and a design system shared by code and Figma.",
        "8 contacts through the site and 5 new jobs in the first month, by the client's count.",
      ],
    },
    {
      title: "UX/UI Designer: Delivery workflow",
      kind: "Paid freelance client project, Vulpes Studio",
      period: "2025",
      summary:
        "Redesign of a delivery confirmation flow for a regional delivery company in Brazil.",
      bullets: [
        "I led the field sessions with 5 couriers and designed the receiver confirmation flow. Pilot with 12 drivers over three weeks.",
        "7 to 8 seconds faster per stop and 2 fewer taps. Record compliance from 92% to 98%, figures from the development and data team.",
      ],
    },
    {
      title: "UX/UI and Web Designer: Dr. Hélio",
      kind: "Paid freelance client project",
      period: "2024",
      summary:
        "Research, information architecture, visual identity, responsive UI, and website delivery for a plastic surgeon.",
      bullets: [
        "Patient interviews and recurring social-media questions shaped the information architecture. The visual identity remains in use.",
      ],
    },
  ],

  educationalProjects: [],

  skills: [
    {
      title: "UX Design",
      body: "Field observation and interviews, interaction design, prototyping, and a client style guide. Usability rounds and design systems shared by Figma and code.",
    },
    {
      title: "Tools",
      body: "Figma, FigJam, React/Vite, TypeScript, HTML/CSS, Tailwind, Supabase, Vercel, Claude Code, Cursor, Codex, Notion, Linear.",
    },
    {
      title: "Languages",
      body: "Portuguese (native), English (fluent), German (B2).",
    },
  ],

  education: [
    {
      name: "AI Software Development",
      where: "WBS Coding School, Berlin",
      when: "2026 to present",
      note: "Deutsch für den Beruf at WBS Coding School, until November 2026.",
    },
    {
      name: "Google UX Design Certificate",
      where: "Professional Certificate, Coursera",
      when: "2025",
    },
    {
      name: "Licenciatura in Biological Sciences",
      where: "Federal Institute of Southeast Minas Gerais",
      when: "2019",
    },
    {
      name: "Technical University of Munich",
      where: "Academic exchange",
      when: "Late 2014 to early 2016",
    },
  ],
};
