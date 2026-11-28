/*
 * Movimento só onde está o foco. Peças animadas (os vídeos curtos da home, o
 * hero) se registram aqui; a cada rolagem, só a que está mais perto do centro
 * da tela, e pelo menos 35% visível, se mexe. As outras ficam paradas.
 */
const items = new Set();
let active = null;
let raf = 0;
let listening = false;

function pick() {
  raf = 0;
  const vh = window.innerHeight;
  const center = vh / 2;
  let best = null;
  let bestDist = Infinity;
  for (const item of items) {
    const r = item.el.getBoundingClientRect();
    const visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    if (visible < Math.min(r.height, vh) * 0.35) continue;
    const dist = Math.abs((r.top + r.bottom) / 2 - center);
    if (dist < bestDist) {
      bestDist = dist;
      best = item;
    }
  }
  if (best === active) return;
  active?.pause();
  active = best;
  active?.play();
}

const schedule = () => {
  if (!raf) raf = requestAnimationFrame(pick);
};

export function registerFocus(el, play, pause) {
  const item = { el, play, pause };
  items.add(item);
  if (!listening) {
    listening = true;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  schedule();
  return () => {
    items.delete(item);
    if (active === item) {
      active = null;
      pause();
    }
    schedule();
    if (!items.size && listening) {
      listening = false;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
  };
}
