import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionGlobalConfig } from "framer-motion";
import "./index.css";
import "./components/mockups/mockups.css";
import "./styles/system.css";
import App from "./App.jsx";
import { PAGES } from "./pages.js";
import { findRoute } from "@/lib/routes";
import { reloadOnceForNewDeploy } from "@/lib/staleDeploy";

// Vite fires this when a chunk's preload fails, typically after a deploy.
// If the reload is skipped (guard), the error reaches the route error page.
window.addEventListener("vite:preloadError", (event) => {
  if (reloadOnceForNewDeploy()) event.preventDefault();
});

const container = document.getElementById("root");

// Each page's HTML file already carries the page itself, rendered at build
// time (scripts/prerender.mjs), so it reads before any script runs. React then
// replaces it with the live page. While that happens, entrance animations are
// skipped: what is already on screen must not fade out and back in.
const prerendered = container.firstElementChild !== null;

async function firstPage() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const path = window.location.pathname.slice(base.length) || "/";
  const route = findRoute(path);
  if (!route) return null;
  try {
    return { page: route.page, Component: (await PAGES[route.page]()).default };
  } catch {
    return null; // the router loads it again and shows its error page if needed
  }
}

async function start() {
  if (prerendered) {
    document.documentElement.classList.add("is-prerendered");
    MotionGlobalConfig.skipAnimations = true;
  }
  const preloaded = await firstPage();
  createRoot(container).render(
    <StrictMode>
      <App preloaded={preloaded} />
    </StrictMode>,
  );
  if (prerendered) {
    window.setTimeout(() => {
      MotionGlobalConfig.skipAnimations = false;
      document.documentElement.classList.remove("is-prerendered");
    }, 1000);
  }
}

start();
