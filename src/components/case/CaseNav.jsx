import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const STABLE_FRAMES = 2;
const USER_SCROLL_KEYS = new Set([
  " ",
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  "Spacebar",
]);

function parseHashId(hash) {
  if (!hash || hash === "#") return null;
  try {
    const id = decodeURIComponent(hash.slice(1));
    return id || null;
  } catch {
    return null;
  }
}

function focusHashTarget(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const focusTarget = el.querySelector(".case-section-label, h2") || el;
  if (!focusTarget.hasAttribute("tabindex")) {
    focusTarget.setAttribute("tabindex", "-1");
  }
  focusTarget.focus({ preventScroll: true });
}

function scrollToHashTarget(el) {
  el.scrollIntoView({ behavior: "instant", block: "start" });
}

function restoreHashOnce() {
  const id = parseHashId(window.location.hash);
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  scrollToHashTarget(el);
  window.requestAnimationFrame(() => focusHashTarget(id));
}

function imageAffectsPrecedingLayout(img, target) {
  if (!img.isConnected) return false;
  if (!(target.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_PRECEDING)) {
    return false;
  }
  if (img.closest("details:not([open]), [hidden], [aria-hidden='true']")) {
    return false;
  }
  const style = window.getComputedStyle(img);
  if (
    style.display === "none" ||
    style.visibility === "hidden" ||
    style.contentVisibility === "hidden"
  ) {
    return false;
  }
  return true;
}

function whenImageCannotBlockLayout(img) {
  if (img.complete) {
    if (typeof img.decode === "function") {
      return img.decode().catch(() => undefined);
    }
    return Promise.resolve();
  }

  const lazyUnstarted = img.loading === "lazy" && !img.currentSrc;
  if (lazyUnstarted) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const done = () => {
      img.removeEventListener("load", done);
      img.removeEventListener("error", done);
      resolve();
    };
    img.addEventListener("load", done);
    img.addEventListener("error", done);
  });
}

function whenPrecedingLayoutIsReady(target) {
  const images = [...document.images]
    .filter((img) => imageAffectsPrecedingLayout(img, target))
    .map(whenImageCannotBlockLayout);
  const fonts = document.fonts?.ready ?? Promise.resolve();
  return Promise.all([fonts, ...images]);
}

function whenDocumentLayoutSettles(target, shouldStop) {
  return new Promise((resolve) => {
    let lastTop = null;
    let lastHeight = null;
    let stable = 0;

    const tick = () => {
      if (shouldStop()) {
        resolve();
        return;
      }
      const top = Math.round(target.getBoundingClientRect().top);
      const height = document.documentElement.scrollHeight;
      if (top === lastTop && height === lastHeight) {
        stable += 1;
        if (stable >= STABLE_FRAMES) {
          resolve();
          return;
        }
      } else {
        stable = 0;
        lastTop = top;
        lastHeight = height;
      }
      window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);
  });
}

/**
 * The section bar of a case. It sits after the opening and stays at the top of
 * the screen while the case is read; on narrow screens it scrolls sideways and
 * keeps the current section in view. Direct URLs (#section) restore after the
 * page has settled; in-page clicks go through the router.
 */
export default function CaseNav({ sections }) {
  const listRef = useRef(null);
  const [active, setActive] = useState(null);

  useLayoutEffect(() => {
    const id = parseHashId(window.location.hash);
    if (!id) return undefined;
    const target = document.getElementById(id);
    if (!target) return undefined;

    let cancelled = false;
    let userMoved = false;
    const shouldStop = () => cancelled || userMoved;

    const markUserMoved = () => {
      userMoved = true;
    };
    const markUserKey = (event) => {
      if (USER_SCROLL_KEYS.has(event.key)) userMoved = true;
    };

    window.addEventListener("wheel", markUserMoved, { passive: true });
    window.addEventListener("touchmove", markUserMoved, { passive: true });
    window.addEventListener("pointerdown", markUserMoved);
    window.addEventListener("keydown", markUserKey);

    restoreHashOnce();
    const outer = window.requestAnimationFrame(() => {
      if (!shouldStop()) restoreHashOnce();
    });

    whenPrecedingLayoutIsReady(target)
      .then(() => whenDocumentLayoutSettles(target, shouldStop))
      .then(() => {
        if (!shouldStop()) restoreHashOnce();
      });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(outer);
      window.removeEventListener("wheel", markUserMoved);
      window.removeEventListener("touchmove", markUserMoved);
      window.removeEventListener("pointerdown", markUserMoved);
      window.removeEventListener("keydown", markUserKey);
    };
  }, []);

  // The section being read: the last one whose top passed the upper third.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let current = null;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  // Moves only the bar, never the page.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const link = list.querySelector('[aria-current="true"]');
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: link ? link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2 : 0,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [active]);

  function onHashClick(event) {
    const id = parseHashId(new URL(event.currentTarget.href).hash);
    if (!id) return;
    window.requestAnimationFrame(() => focusHashTarget(id));
  }

  return (
    <nav className="case-nav" aria-label="Case sections">
      <ol className="case-nav__list" ref={listRef}>
        {sections.map(({ id, label }) => (
          <li key={id}>
            {/* A router Link, not a bare anchor: the router records the
              scroll position before the jump, so Back returns there. */}
            <Link
              to={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              onClick={onHashClick}
            >
              {label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
