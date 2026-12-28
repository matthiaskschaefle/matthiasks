// The projects, once. The Home cards, the opening of each case and the
// "Next project" card all read from here, so a title or a number changes in
// one place. Every number comes from the case it belongs to.

// The home previews carry a printed header line and, after the product scene,
// a slide of numbers. Only the product scene is shown, framed on the product;
// the numbers are real text on the page. The video files stay untouched.
const PRODUCT_CROP = { scale: 1.1, x: 0.0455, y: 0.0909 };

export const PROJECTS = [
  {
    id: "marcelo",
    href: "/marcelo-gramas",
    name: "Marcelo Gramas",
    title: "A first website that brought in 13+ paid jobs",
    context: "A landscaping company in Brazil with 30 years of work and no website.",
    role: "Research, UX/UI, identity, design system",
    result: "13+ paid jobs and R$ 30k+ in paid work since October 2026",
    still: "/media/marcelo-product.jpg",
    alt: "The Marcelo Gramas website on a desktop browser and on a phone",
    video: {
      src: "/media/marcelo-home-preview.mp4",
      start: 0,
      end: 2.7,
      crop: PRODUCT_CROP,
    },
    featured: true,
  },
  {
    id: "delivery",
    href: "/delivery",
    name: "Delivery app",
    title: "Delivery confirmations, 7 to 8 seconds faster per stop",
    context: "A confirmation flow for drivers who make 80 to 130 stops a day.",
    role: "Field research, UX/UI",
    result: "2 fewer taps, and record compliance from 92% to 98% in the pilot",
    still: "/media/delivery-film-poster.jpg",
    alt: "The redesigned proof of delivery on a phone, with receiver options in two labeled groups. Invented data",
    video: { src: "/media/delivery-film.mp4", start: 9.3, end: 40.2 },
    featured: true,
  },
  {
    id: "mappe",
    href: "/mappe",
    name: "Mappe",
    title: "The job search app I built and open every morning",
    context: "A personal product that replaced a tracker file, an inbox, and a pile of folders.",
    role: "Product design, design system, front end",
    result: "199 jobs scored, 51 applications tracked, 620 automated tests on every push",
    still: "/media/mappe-product.jpg",
    alt: "The Mappe dashboard on a desktop browser and on a phone",
    video: {
      src: "/media/mappe-home-preview.mp4",
      start: 0,
      end: 2.7,
      crop: PRODUCT_CROP,
    },
    featured: true,
  },
  {
    id: "artesano",
    href: "/artesano",
    name: "Artesano Cafeteria",
    title: "From a blurry JPG to a logo that is ready to print",
    context: "Brand identity for a new coffee shop in Brazil. Cups shown as an AI mockup.",
    role: "Brand identity, brand guide",
    result: "Approved the day after the brief",
    still: "/assets/portfolio/2026/10/artesano/mockup-copos.webp",
    alt: "Two takeaway cups and a napkin with the Artesano logo, an AI mockup",
  },
  {
    id: "doctor",
    href: "/doctor",
    name: "Dr. Hélio Alves",
    title: "A clinic website built around what patients ask",
    context: "Website and visual identity for a plastic surgeon in São Paulo.",
    role: "Research, UX/UI, identity, WordPress",
    result: "Logo and palette still in use since 2024",
    still: "/assets/portfolio/2025/09/doctor-redesign-home.webp",
    alt: "The homepage designed for Dr. Hélio Alves in 2024",
    framed: true,
  },
];

export const projectById = (id) => PROJECTS.find((project) => project.id === id);

/** The project after this one, back to the first at the end. */
export function nextProject(id) {
  const index = PROJECTS.findIndex((project) => project.id === id);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
