// One chunk per page, keyed by the `page` of each route in src/lib/routes.js.
// App.jsx builds the router from it; main.jsx loads the first page before
// the first render. On later navigations the router loads the chunk before
// the navigation commits, so the old page stays on screen until the new one
// can render (no blank frame), and ScrollRestoration measures the real page.
export const PAGES = {
  home: () => import("./Home.jsx"),
  about: () => import("./About.jsx"),
  resume: () => import("./Resume.jsx"),
  delivery: () => import("./Delivery.jsx"),
  marcelo: () => import("./MarceloGramas.jsx"),
  doctor: () => import("./Doctor.jsx"),
  duopet: () => import("./DuoPet.jsx"),
  mappe: () => import("./Mappe.jsx"),
  artesano: () => import("./Artesano.jsx"),
  legal: () => import("./Legal.jsx"),
};
