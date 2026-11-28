import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Menu lateral do case, só em telas largas (CSS). Mostra as seções e marca a
 * que está sendo lida; um traço da cor da marca desliza até ela. As seções do
 * "processo completo" abrem o processo pelo link (#id), como o índice do case.
 * Vai para o <body> por portal: assim nenhuma animação da página prende o
 * position: fixed dentro de um bloco que se move.
 */
export default function CaseSideNav({ sections }) {
  // Alguns cases já começam com uma seção "overview": aí o topo não ganha item próprio.
  const hasOverview = /^(overview|summary)$/i.test(sections[0]?.label ?? "");
  const items = hasOverview ? sections : [{ id: "top", label: "Overview" }, ...sections];
  const [active, setActive] = useState("top");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let current = hasOverview ? sections[0].id : "top";
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections, hasOverview]);

  const index = Math.max(
    0,
    items.findIndex((i) => i.id === active),
  );

  return createPortal(
    <nav className="case-side-nav" aria-label="Case sections">
      <span className="case-side-nav__marker" style={{ "--i": index }} aria-hidden="true" />
      <ol>
        {items.map(({ id, label }) => (
          <li key={id}>
            {id === "top" ? (
              <a
                href="#main"
                aria-current={active === id ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                {label}
              </a>
            ) : (
              <Link to={`#${id}`} aria-current={active === id ? "true" : undefined}>
                {cap(label)}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>,
    document.body,
  );
}
