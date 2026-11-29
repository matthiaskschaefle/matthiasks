import { useEffect, useRef, useState } from "react";
import { registerFocus } from "../lib/focusMotion.js";

/**
 * CardFilm: o "vídeo" de cada card da home, feito em código. Duas cenas em
 * loop de 7,5 s: o resultado em números grandes que contam, depois o trabalho
 * (navegador, celular, peça de marca ou recortes da interface em 3D).
 *
 * É tudo CSS: só anima quando o card é o foco da tela (src/lib/focusMotion.js);
 * fora do foco fica parado no resultado. Com reduced motion, o resultado fica
 * estático. Sem vídeo para baixar, sem botão, nítido em qualquer tela.
 */

const Count = ({ item, k }) =>
  item.text ? (
    <b className="cf-num">{item.text}</b>
  ) : (
    <b
      className="cf-num cf-count"
      style={{ "--to": item.value, "--from": item.from ?? 0, "--k": k }}
    >
      {/* O número de verdade fica no texto; a contagem desenhada é só visual. */}
      <span className="ms-visually-hidden">
        {item.prefix}
        {item.value}
        {item.suffix}
      </span>
      <span aria-hidden="true">
        {item.prefix}
        <span className="cf-digits" />
        {item.suffix}
      </span>
    </b>
  );

function Visual({ visual }) {
  const { kind, images = [], url } = visual;
  if (kind === "browser") {
    return (
      <div className="cf-browser">
        <div className="cf-browser__bar">
          <i />
          <i />
          <i />
          {url && <span>{url}</span>}
        </div>
        <img src={images[0]} alt="" />
      </div>
    );
  }
  if (kind === "phones") {
    return (
      <div className="cf-phones">
        {images.map((src, i) => (
          <img key={src} src={src} alt="" className="cf-phone" style={{ "--k": i }} />
        ))}
      </div>
    );
  }
  if (kind === "fragments") {
    return (
      <div className="cf-space">
        <div className="cf-rig">
          {visual.pieces.map((p, i) => (
            <span
              key={i}
              className="cf-frag"
              style={{
                "--k": i,
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size * 100}%`,
                aspectRatio: `${p.w * p.iw} / ${p.h * p.ih}`,
                backgroundImage: `url(${p.src})`,
                backgroundSize: `${100 / p.w}% auto`,
                backgroundPosition: `${p.w < 1 ? (p.x / (1 - p.w)) * 100 : 0}% ${
                  p.h < 1 ? (p.y / (1 - p.h)) * 100 : 0
                }%`,
                "--z": `${p.z}px`,
                "--r": `${p.rot ?? 0}deg`,
              }}
            />
          ))}
        </div>
      </div>
    );
  }
  return <img src={images[0]} alt="" className="cf-product" />;
}

export default function CardFilm({ film, alt, className = "" }) {
  const ref = useRef(null);
  const [still] = useState(
    () =>
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (still || !ref.current) return undefined;
    const el = ref.current;
    return registerFocus(
      el,
      () => el.classList.add("is-playing"),
      () => el.classList.remove("is-playing"),
    );
  }, [still]);

  const { theme, numbers, visual } = film;
  const style = {
    "--cf-dark": theme.dark,
    "--cf-dark-top": theme.darkTop,
    "--cf-light": theme.light,
    "--cf-ink": theme.ink,
    "--cf-accent": theme.accent,
  };

  return (
    <div
      ref={ref}
      className={`card-film${still ? " is-still" : ""} ${className}`.trim()}
      style={style}
      role="img"
      aria-label={alt}
    >
      <div className="cf-scene cf-scene--a" aria-hidden="true">
        <p className="cf-eyebrow">{numbers.eyebrow}</p>
        <div className="cf-nums">
          {numbers.items.map((item, k) => (
            <div key={item.label} className="cf-item" style={{ "--k": k }}>
              <Count item={item} k={k} />
              <span className="cf-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={`cf-scene cf-scene--b cf-scene--${visual.kind}`} aria-hidden="true">
        <div className="cf-copy">
          {visual.eyebrow && <p className="cf-eyebrow">{visual.eyebrow}</p>}
          <p className="cf-title">{visual.text}</p>
        </div>
        <div className="cf-visual">
          <Visual visual={visual} />
        </div>
      </div>
    </div>
  );
}
