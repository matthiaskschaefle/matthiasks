/*
 * Movimento só onde está o foco. Peças animadas (cards da home, hero, vídeos
 * dos cases) se registram aqui, e só a que está sob a linha de foco (o meio da
 * tela) se mexe. As outras ficam paradas.
 *
 * - A distância é medida até a borda da peça: quem cobre a linha de foco tem
 *   distância zero. Assim o hero no topo da página ganha no celular, mesmo com
 *   o centro dele acima do meio da tela.
 * - Peças lado a lado dentro de um [data-focus-group] tocam juntas (os três
 *   vídeos do DuoPet no desktop).
 * - Além da rolagem, a escolha é refeita quando o layout muda (fontes,
 *   imagens), quando a página volta do cache do Safari e quando a aba volta a
 *   ficar visível. Nesses dois últimos casos a peça ativa recomeça a tocar.
 * - Peças "lead" (o hero da home) ganham sempre que estão quase inteiras na
 *   tela. Em telas altas a linha de foco cai abaixo do hero e o primeiro card
 *   roubava o movimento: o hero ficava parado no desktop.
 */
const items = new Set();
let active = new Set();
let raf = 0;
let listening = false;
let io = null;

function rowMates(best, rects) {
  const group = best.el.closest("[data-focus-group]");
  if (!group) return [best];
  const r = rects.get(best);
  return [...items].filter((item) => {
    if (item.el.closest("[data-focus-group]") !== group) return false;
    const o = rects.get(item);
    const overlap = Math.min(o.bottom, r.bottom) - Math.max(o.top, r.top);
    return overlap > Math.min(o.height, r.height) * 0.5;
  });
}

function pick() {
  raf = 0;
  const vh = window.innerHeight;
  const line = vh / 2;
  const rects = new Map();
  let best = null;
  let bestScore = Infinity;
  for (const item of items) {
    if (!item.lead) continue;
    const r = item.el.getBoundingClientRect();
    if (!r.height) continue;
    const visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    if (visible >= r.height * 0.6) {
      best = item;
      bestScore = -1;
    }
  }
  for (const item of items) {
    if (bestScore < 0) break;
    const r = item.el.getBoundingClientRect();
    rects.set(item, r);
    if (!r.height) continue;
    const visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    if (visible < Math.min(r.height, vh) * 0.35) continue;
    const edge = r.top > line ? r.top - line : r.bottom < line ? line - r.bottom : 0;
    // Empate (duas peças cobrem a linha): fica a de centro mais perto do meio.
    const score = edge * 10 + Math.abs((r.top + r.bottom) / 2 - line) / 100;
    if (score < bestScore) {
      bestScore = score;
      best = item;
    }
  }
  const next = new Set(best ? rowMates(best, rects) : []);
  for (const item of active) if (!next.has(item)) item.pause();
  for (const item of next) if (!active.has(item)) item.play();
  active = next;
}

const schedule = () => {
  if (!raf) raf = requestAnimationFrame(pick);
};

// Depois de voltar do cache ou do segundo plano, o navegador pode ter parado
// vídeos e loops: a peça ativa toca de novo.
const resume = () => {
  if (document.visibilityState !== "visible") return;
  active.forEach((item) => item.play());
  schedule();
};

function listen(on) {
  const method = on ? "addEventListener" : "removeEventListener";
  window[method]("scroll", schedule, { passive: true });
  window[method]("resize", schedule);
  window[method]("load", schedule);
  window[method]("pageshow", resume);
  document[method]("visibilitychange", resume);
  if (on) {
    io = new IntersectionObserver(schedule, { threshold: [0, 0.35, 0.7, 1] });
    document.fonts?.ready.then(schedule);
  } else {
    io?.disconnect();
    io = null;
  }
}

export function registerFocus(el, play, pause, { lead = false } = {}) {
  const item = { el, play, pause, lead };
  items.add(item);
  if (!listening) {
    listening = true;
    listen(true);
  }
  io?.observe(el);
  schedule();
  return () => {
    items.delete(item);
    io?.unobserve(el);
    if (active.has(item)) {
      active.delete(item);
      pause();
    }
    schedule();
    if (!items.size && listening) {
      listening = false;
      listen(false);
    }
  };
}
