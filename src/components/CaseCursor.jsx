import { useEffect, useRef } from "react";

/**
 * Uma pílula "Open case" que segue o ponteiro sobre os cards de case, para
 * deixar claro que o card inteiro abre o case. Só com mouse (hover e ponteiro
 * fino); no toque não aparece. O cursor do sistema continua lá: a pílula vai
 * ao lado dele, nunca no lugar. Com reduced motion ela segue sem atraso.
 */
export default function CaseCursor({ selector = ".work-item", label = "Open case" }) {
  const ref = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let shown = false;
    let raf = 0;

    const tick = () => {
      x += (tx - x) * (reduce ? 1 : 0.22);
      y += (ty - y) * (reduce ? 1 : 0.22);
      el.style.transform = `translate3d(${x + 18}px, ${y + 18}px, 0)`;
      if (shown || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5)
        raf = requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const over = e.target instanceof Element && e.target.closest(selector);
      if (over && !shown) {
        if (!el.classList.contains("is-on")) {
          x = tx;
          y = ty;
        }
        shown = true;
        el.classList.add("is-on");
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
      } else if (!over && shown) {
        shown = false;
        el.classList.remove("is-on");
      }
    };
    const onLeave = () => {
      shown = false;
      el.classList.remove("is-on");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onLeave);
    };
  }, [selector]);

  return (
    <div className="case-cursor" ref={ref} aria-hidden="true">
      {label}
      <svg width="12" height="12" viewBox="0 0 12 12">
        <path
          d="M3 9l6-6M4.5 3H9v4.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
