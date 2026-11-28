import Lenis from "lenis";

/*
 * Rolagem leve: a roda do mouse e o trackpad ganham um amortecimento curto
 * (Lenis). No toque a rolagem continua nativa. Com reduced motion, nada muda.
 * Quando um diálogo trava a página (overflow: hidden no <html>, como o
 * Lightbox), a rolagem suave para junto.
 */
export function startSmoothScroll() {
  if (typeof window === "undefined") return () => {};
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduce) return () => {};

  const lenis = new Lenis({
    lerp: 0.14,
    wheelMultiplier: 1,
    smoothWheel: true,
    autoRaf: true,
    allowNestedScroll: true,
    prevent: (node) => Boolean(node.closest?.("[data-lenis-prevent], [role='dialog']")),
  });

  const html = document.documentElement;
  const sync = () => (html.style.overflow === "hidden" ? lenis.stop() : lenis.start());
  const mo = new MutationObserver(sync);
  mo.observe(html, { attributes: true, attributeFilter: ["style"] });

  return () => {
    mo.disconnect();
    lenis.destroy();
  };
}
