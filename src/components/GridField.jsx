import { useEffect, useRef } from "react";

/*
 * GridField: quiet square grid behind the home hero. Cells under the cursor
 * light up in the site's sage and gold and fade out, leaving a short trail.
 * When the pointer rests (or on touch screens) a few cells breathe on their
 * own, so the grid never feels dead.
 *
 * - Canvas, one draw per frame and only while something is fading.
 * - Stops when the hero leaves the screen or the tab is hidden.
 * - Reduced motion: the grid stays, nothing lights up.
 * - pointer-events: none, so it never takes a click.
 */

const CELL = 56;
const FADE_MS = 1100;
const IDLE_MS = 2200;
const AMBIENT_EVERY_MS = 900;
const LINE = "rgba(26, 24, 21, 0.06)";
// Sage (brand-400) and gold (gold-400) from the palette, at low strength.
const TINTS = [
  [95, 142, 82, 0.26],
  [201, 169, 110, 0.32],
];

export default function GridField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const grid = document.createElement("canvas");
    const lit = new Map(); // "col,row" -> { t0, tint, peak }
    let w = 0;
    let h = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let offsetX = 0;
    let raf = 0;
    let inView = true;
    let lastMove = 0;
    let lastAmbient = 0;
    let lastKey = "";

    const drawGrid = () => {
      if (!w || !h) return;
      grid.width = w * dpr;
      grid.height = h * dpr;
      const g = grid.getContext("2d");
      g.scale(dpr, dpr);
      g.strokeStyle = LINE;
      g.lineWidth = 1;
      g.beginPath();
      for (let x = offsetX; x <= w; x += CELL) {
        g.moveTo(Math.round(x) + 0.5, 0);
        g.lineTo(Math.round(x) + 0.5, h);
      }
      for (let y = 0; y <= h; y += CELL) {
        g.moveTo(0, Math.round(y) + 0.5);
        g.lineTo(w, Math.round(y) + 0.5);
      }
      g.stroke();
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      // Center the grid on the page so it lines up with the content column.
      offsetX = ((w / 2) % CELL) - CELL / 2;
      cols = Math.ceil((w - offsetX) / CELL) + 1;
      rows = Math.ceil(h / CELL);
      drawGrid();
      paint(performance.now());
    };

    const light = (col, row, peak = 1) => {
      if (col < 0 || row < 0 || col >= cols || row >= rows) return;
      const key = `${col},${row}`;
      const tint = TINTS[(col * 7 + row * 3) % TINTS.length];
      lit.set(key, { t0: performance.now(), tint, peak });
    };

    function paint(now) {
      // Hidden or not laid out yet (route change): nothing to draw.
      if (!w || !h || !grid.width || !grid.height) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const [key, cell] of lit) {
        const age = (now - cell.t0) / FADE_MS;
        if (age >= 1) {
          lit.delete(key);
          continue;
        }
        const [col, row] = key.split(",").map(Number);
        const [r, g, b, a] = cell.tint;
        // Ease-out fade: bright on arrival, long soft tail.
        const alpha = a * cell.peak * (1 - age) ** 2;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.fillRect(offsetX + col * CELL + 1, row * CELL + 1, CELL - 1, CELL - 1);
      }
      ctx.drawImage(grid, 0, 0, w, h);
    }

    const frame = (now) => {
      raf = 0;
      if (!inView || document.hidden) return;
      if (!reduce && now - lastMove > IDLE_MS && now - lastAmbient > AMBIENT_EVERY_MS) {
        lastAmbient = now;
        // Breathing cells stay in the upper part, around the hero.
        light(
          Math.floor(Math.random() * cols),
          Math.floor(Math.random() * Math.max(1, rows * 0.7)),
          0.55,
        );
      }
      paint(now);
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && inView && !document.hidden && !reduce) raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - offsetX;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || y > rect.height) return;
      const col = Math.floor(x / CELL);
      const row = Math.floor(y / CELL);
      const key = `${col},${row}`;
      lastMove = performance.now();
      if (key === lastKey) return;
      lastKey = key;
      light(col, row);
      start();
    };

    const onVisibility = () => (document.hidden ? null : start());

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
    });
    io.observe(canvas);
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="grid-field" aria-hidden="true" />;
}
