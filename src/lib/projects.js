// The projects, once. The Home cards, the opening of each case and the
// "Next project" card all read from here, so a title or a number changes in
// one place. Every number comes from the case it belongs to.

// `video` is the 3D film of the project. It plays whole, in a loop, on the Home
// card and at the top of the case. Its poster is the picture of the "Next
// project" card.

export const PROJECTS = [
  {
    id: "marcelo",
    href: "/marcelo-gramas",
    name: "Marcelo Gramas",
    title: "A first website that brought in 13+ paid jobs",
    context: "A landscaping company in Brazil with 30 years of work and no website.",
    role: "Research, UX/UI, identity, design system",
    result: "13+ paid jobs and R$ 30k+ in paid work since October 2026",
    video: {
      src: "/media/marcelo-gramas.mp4",
      poster: "/media/marcelo-gramas-poster.webp",
      alt: "3D film of the Marcelo Gramas website on a laptop, the quote form on a phone, and the results: 13+ paid jobs and R$ 30k+ in paid work",
      width: 1920,
      height: 1080,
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
    video: {
      src: "/media/delivery.mp4",
      poster: "/media/delivery-poster.webp",
      alt: "3D film of the redesigned proof of delivery on a phone, with invented data on the screens: prefilled fields, receiver options, photo checks, and the results of the pilot",
      width: 1920,
      height: 1080,
    },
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
    video: {
      src: "/media/mappe.mp4",
      poster: "/media/mappe-poster.webp",
      alt: "3D film of Mappe on a laptop with demo data: the dashboard, one application, the new jobs, and the project numbers",
      width: 1920,
      height: 1080,
    },
    featured: true,
  },
  {
    id: "artesano",
    href: "/artesano",
    name: "Artesano Cafeteria",
    title: "From a blurry JPG to a logo that is ready to print",
    context:
      "Brand identity for a new coffee shop in Brazil. The film shows the ordering app I am building for the same shop.",
    role: "Brand identity, brand guide",
    result: "Approved the day after the brief",
    video: {
      src: "/media/artesano-operacao.mp4",
      poster: "/media/artesano-operacao-poster.webp",
      alt: "3D film of the Artesano ordering app on a tablet: open tables, the kitchen queue, the stock list, and dark mode. Demo data",
      width: 1920,
      height: 1080,
    },
    featured: true,
  },
  {
    id: "doctor",
    href: "/doctor",
    name: "Dr. Hélio Alves",
    title: "A clinic website built around what patients ask",
    context: "Website and visual identity for a plastic surgeon in São Paulo.",
    role: "Research, UX/UI, identity, WordPress",
    result: "Logo and palette still in use since 2024",
    video: {
      src: "/media/dr-helio.mp4",
      poster: "/media/dr-helio-poster.webp",
      alt: "3D film of the Dr. Hélio Alves website on a laptop and a phone: frequent questions, the first visit step by step, and the research behind it. The site as delivered in 2024",
      width: 1920,
      height: 1080,
    },
  },
];

// Course work with a film of its own. It is not client work, so it stays out of
// the cards and of the "Next project" loop.
export const DUOPET = {
  id: "duopet",
  href: "/duopet",
  video: {
    src: "/media/duopet.mp4",
    poster: "/media/duopet-poster.webp",
    alt: "3D film of the DuoPet prototype on a phone: the vets on a map, the booking steps, the results of the survey, and the scheduling time in test round 2",
    width: 1920,
    height: 1080,
  },
};

export const projectById = (id) => PROJECTS.find((project) => project.id === id);

/** The project after this one, back to the first at the end. */
export function nextProject(id) {
  const index = PROJECTS.findIndex((project) => project.id === id);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
