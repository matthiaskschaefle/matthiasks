/*
 * Motion do site inteiro, num lugar só. A cada troca de rota:
 * - a página entra (fade e subida curta);
 * - o título principal se revela de baixo para cima;
 * - blocos de conteúdo (títulos, parágrafos de case, figuras, cards, listas)
 *   entram quando aparecem na tela, em cascata dentro do mesmo lote;
 * - imagens das figuras assentam de um leve zoom;
 * - blocos que nascem depois (o "processo completo" aberto) entram do mesmo jeito.
 * Elementos que já têm animação própria (framer-motion põe opacity inline)
 * e tudo dentro deles fica de fora, para nada animar duas vezes.
 * Com prefers-reduced-motion nada disso roda.
 */

const TARGETS = [
  "h2",
  "h3",
  "figure",
  "blockquote",
  "table",
  ".hero-content",
  ".case-subtitle",
  ".case-hero-byline",
  ".in-short-item",
  ".case-section-body > p",
  ".case-section-body > ul",
  ".case-section-body > ol",
  ".mg-stats > div",
  ".about-highlights > div",
  ".about-skill-chip",
  ".tools-row > li",
  ".tools-group-label",
  ".section-header",
  ".case-contents",
  ".full-process-gate",
  ".case-pagination a",
  ".resume-section",
  ".legal-section",
].join(",");

const SKIP = ".hero-morph, [data-no-reveal], .header-clock, .site-header";

function eligible(el) {
  if (el.classList.contains("rv")) return false;
  if (el.closest(SKIP)) return false;
  // Já animado pelo framer-motion (estilo inline) ou dentro de algo que vai revelar.
  const anim = el.closest('[style*="opacity"], .rv');
  return !anim || anim === el ? !el.matches('[style*="opacity"]') : false;
}

export function startSiteMotion(main) {
  if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  // Primeira página vinda pronta do HTML (src/main.jsx): o que já está na tela
  // fica como está. Só o que estiver abaixo da dobra entra ao rolar.
  const fromHtml = document.documentElement.classList.contains("is-prerendered");
  const onScreen = (el) => {
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  };

  if (!fromHtml) {
    main.classList.remove("page-enter");
    void main.offsetWidth; // reinicia a animação de entrada a cada rota
    main.classList.add("page-enter");

    const title = main.querySelector("h1");
    if (title && eligible(title)) title.classList.add("title-reveal");
  }

  const io = new IntersectionObserver(
    (entries) => {
      const shown = entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target)
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
      shown.forEach((el, i) => {
        el.style.setProperty("--rv-d", `${Math.min(i, 6) * 70}ms`);
        el.classList.add("is-in");
        io.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );

  const scan = (root) => {
    const found = root.matches?.(TARGETS) ? [root] : [];
    root.querySelectorAll?.(TARGETS).forEach((el) => found.push(el));
    found.forEach((el) => {
      if (!eligible(el)) return;
      if (fromHtml && onScreen(el)) return;
      el.classList.add("rv");
      io.observe(el);
    });
  };

  // Espera o React desenhar a página antes de procurar os blocos.
  const raf = requestAnimationFrame(() => scan(main));
  const mo = new MutationObserver((list) => {
    list.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && scan(n)));
  });
  mo.observe(main, { childList: true, subtree: true });

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    mo.disconnect();
  };
}
