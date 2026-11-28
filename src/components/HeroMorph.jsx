import { useEffect, useRef, useState } from "react";
import { registerFocus } from "../lib/focusMotion.js";

/*
 * HeroMorph: uma forma só, que vira um componente de interface atrás do outro
 * (botão, loader, check, toggle, slider, gráfico, toast) com um cursor fazendo
 * cada mudança. Inspirado no prompt "one shape, never cut" (twoclipping-402193)
 * do awesome-opus5-5-videos.
 *
 * Tudo é função do tempo: cada propriedade é a soma de uma mola por mudança de
 * alvo (resposta ao degrau em forma fechada), então qualquer instante pode ser
 * desenhado sem estado entre quadros e o fim do loop é igual ao começo.
 * Fora da tela ou pausado, o rAF para. Com reduced motion fica o botão parado.
 */

const LOOP = 9.6;

// Mola levemente subamortecida: pouco overshoot, nada de quique.
function spring(t, freq = 1.7, zeta = 0.78) {
  if (t <= 0) return 0;
  const w = 2 * Math.PI * freq;
  const wd = w * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * w * t) * (Math.cos(wd * t) + ((zeta * w) / wd) * Math.sin(wd * t));
}

// Valor que muda de alvo várias vezes: o primeiro alvo mais uma mola por mudança.
function track(keys, t, freq, zeta) {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i += 1) {
    v += (keys[i][1] - keys[i - 1][1]) * spring(t - keys[i][0], freq, zeta);
  }
  return v;
}

const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp01 = (x) => Math.max(0, Math.min(1, x));

// Estados: começo, tamanho, raio e cor (RGB) da forma.
const INK = [26, 24, 21];
const GREEN = [46, 73, 52];
const TRACK = [221, 218, 210];
const WHITE = [255, 255, 255];
const STATES = [
  { id: "button", at: 0, w: 156, h: 46, r: 23, c: INK },
  { id: "loader", at: 1.25, w: 46, h: 46, r: 23, c: INK },
  { id: "check", at: 2.05, w: 46, h: 46, r: 23, c: GREEN },
  { id: "toggle", at: 2.85, w: 84, h: 46, r: 23, c: TRACK },
  { id: "slider", at: 4.05, w: 196, h: 10, r: 5, c: TRACK },
  { id: "chart", at: 5.75, w: 196, h: 118, r: 16, c: WHITE },
  { id: "toast", at: 7.3, w: 176, h: 46, r: 14, c: INK },
  { id: "button", at: 8.5, w: 156, h: 46, r: 23, c: INK },
];
// Repete o primeiro estado depois do fim, para o fechamento do loop ser contínuo.
const keysOf = (prop) => [
  ...STATES.map((s) => [s.at, s[prop]]),
  [LOOP + STATES[1].at, STATES[1][prop]],
];
const KEYS = {
  w: keysOf("w"),
  h: keysOf("h"),
  r: keysOf("r"),
  c: [0, 1, 2].map((i) => [
    ...STATES.map((s) => [s.at, s.c[i]]),
    [LOOP + STATES[1].at, STATES[1].c[i]],
  ]),
};

// Cursor: pontos (s, x, y) em px a partir do centro, e os cliques.
const PATH = [
  [0, 78, 74],
  [0.6, 78, 74],
  [1.05, 8, 6],
  [1.6, 60, 58],
  [2.9, 60, 58],
  [3.3, 20, 4],
  [3.8, 64, 52],
  [4.1, 64, 52],
  [4.35, -58, 4],
  [4.55, -58, 4],
  [5.25, 52, 4],
  [5.55, 74, 60],
  [6.5, 74, 60],
  [6.85, 40, -6],
  [7.3, 82, 70],
  [9.2, 82, 70],
  [9.6, 78, 74],
];
const CLICKS = [1.12, 3.36, 4.45];
const DRAG = [4.55, 5.25]; // o cursor segura o botão do slider nesse intervalo

function cursorAt(t) {
  for (let i = 1; i < PATH.length; i += 1) {
    if (t <= PATH[i][0]) {
      const [t0, x0, y0] = PATH[i - 1];
      const [t1, x1, y1] = PATH[i];
      const k = ease((t - t0) / (t1 - t0 || 1));
      return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
    }
  }
  return [PATH[0][1], PATH[0][2]];
}

// Conteúdo de cada estado entra depois que a forma chega e sai antes da próxima mudança.
function contentAlpha(t, start, end) {
  const inA = clamp01((t - start - 0.12) / 0.2);
  const outA = 1 - clamp01((t - end + 0.14) / 0.12);
  return Math.min(inA, outA);
}

export default function HeroMorph() {
  const stageRef = useRef(null);
  const shapeRef = useRef(null);
  const cursorRef = useRef(null);
  const rippleRef = useRef(null);
  const layers = useRef({});
  const parts = useRef({});
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduce || paused) return undefined;
    let raf = 0;
    let visible = false;
    let offset = null;

    const draw = (now) => {
      if (offset === null) offset = now / 1000;
      const t = (now / 1000 - offset) % LOOP;

      // Forma
      const w = track(KEYS.w, t);
      const h = track(KEYS.h, t);
      const r = track(KEYS.r, t);
      const c = KEYS.c.map((k) => Math.round(Math.max(0, Math.min(255, track(k, t, 2.2, 0.95)))));
      const press = CLICKS.reduce((m, ct) => {
        const d = t - ct;
        return d >= 0 && d < 0.28 ? Math.min(m, 1 - 0.05 * Math.sin((d / 0.28) * Math.PI)) : m;
      }, 1);
      const s = shapeRef.current.style;
      s.width = `${w}px`;
      s.height = `${h}px`;
      s.borderRadius = `${r}px`;
      s.backgroundColor = `rgb(${c[0]},${c[1]},${c[2]})`;
      s.transform = `translate(-50%,-50%) scale(${press})`;
      s.boxShadow =
        STATES.find((x, i) => t >= x.at && t < (STATES[i + 1]?.at ?? LOOP))?.id === "chart"
          ? "0 18px 40px -18px rgba(26,24,21,.35), 0 0 0 1px rgba(26,24,21,.06)"
          : "0 14px 30px -16px rgba(26,24,21,.45)";

      // Conteúdo de cada estado (o botão do fim do loop reaproveita a camada 0)
      STATES.slice(0, -1).forEach((st, i) => {
        const el = layers.current[`${st.id}-${i}`];
        if (!el) return;
        const alpha =
          i === 0
            ? Math.max(contentAlpha(t, -1, 1.25), contentAlpha(t, 8.5, LOOP + 1.25))
            : contentAlpha(t, st.at, STATES[i + 1].at);
        el.style.opacity = alpha;
        el.style.filter = alpha < 1 ? `blur(${(1 - alpha) * 6}px)` : "none";
      });

      // Detalhes que se mexem dentro dos estados
      const p = parts.current;
      p.spinner.style.transform = `rotate(${t * 520}deg)`;
      p.check.style.strokeDashoffset = `${24 * (1 - ease(clamp01((t - 2.2) / 0.35)))}`;
      const knob = spring(t - 3.36, 2.4, 0.7);
      p.knob.style.transform = `translateX(${-19 + 38 * knob}px)`;
      p.toggle.style.backgroundColor = `rgb(${Math.round(221 + (46 - 221) * clamp01(knob))},${Math.round(218 + (73 - 218) * clamp01(knob))},${Math.round(210 + (52 - 210) * clamp01(knob))})`;
      const drag =
        t < DRAG[0]
          ? 0.22
          : t < DRAG[1]
            ? 0.22 + 0.62 * ease((t - DRAG[0]) / (DRAG[1] - DRAG[0]))
            : 0.84;
      p.fill.style.width = `${drag * 100}%`;
      p.thumb.style.left = `${drag * 100}%`;
      p.bars.forEach((b, i) => {
        const k = spring(t - (5.95 + i * 0.09), 2, 0.8);
        b.style.transform = `scaleY(${Math.max(0, k)})`;
      });
      p.tip.style.opacity = clamp01((t - 6.9) / 0.15) * (1 - clamp01((t - 7.2) / 0.1));

      // Cursor e clique
      const [cx, cy] = cursorAt(t);
      const down =
        CLICKS.some((ct) => t >= ct - 0.05 && t < ct + 0.12) || (t >= DRAG[0] && t < DRAG[1]);
      cursorRef.current.style.transform = `translate(${cx}px,${cy}px) scale(${down ? 0.88 : 1})`;
      const lastClick = [...CLICKS].reverse().find((ct) => t >= ct);
      const rk = lastClick === undefined ? 1 : clamp01((t - lastClick) / 0.45);
      const rpos = lastClick === undefined ? [0, 0] : cursorAt(lastClick);
      rippleRef.current.style.transform = `translate(${rpos[0]}px,${rpos[1]}px) scale(${0.3 + rk * 1.1})`;
      rippleRef.current.style.opacity = `${(1 - rk) * 0.5}`;

      if (visible) raf = requestAnimationFrame(draw);
    };

    // Só anima quando é o foco da tela (src/lib/focusMotion.js).
    const unregister = registerFocus(
      stageRef.current,
      () => {
        visible = true;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      },
      () => {
        visible = false;
        cancelAnimationFrame(raf);
      },
    );
    return () => {
      unregister();
      cancelAnimationFrame(raf);
    };
  }, [reduce, paused]);

  const layer = (id, i, children) => (
    <div
      className={`morph-layer morph-layer--${id}`}
      ref={(el) => {
        layers.current[`${id}-${i}`] = el;
      }}
      style={i === 0 ? undefined : { opacity: 0 }}
    >
      {children}
    </div>
  );

  return (
    <div className="hero-morph" ref={stageRef}>
      <div className="morph-stage" aria-hidden="true">
        <div className="morph-shape" ref={shapeRef}>
          {layer("button", 0, <span className="morph-label">View work</span>)}
          {layer(
            "loader",
            1,
            <span
              className="morph-spinner"
              ref={(el) => {
                parts.current.spinner = el;
              }}
            />,
          )}
          {layer(
            "check",
            2,
            <svg viewBox="0 0 24 24" className="morph-check">
              <path
                ref={(el) => {
                  parts.current.check = el;
                }}
                d="M6 12.5l4 4 8-9"
                fill="none"
                stroke="#fff"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="24"
              />
            </svg>,
          )}
          {layer(
            "toggle",
            3,
            <span
              className="morph-toggle"
              ref={(el) => {
                parts.current.toggle = el;
              }}
            >
              <span
                className="morph-knob"
                ref={(el) => {
                  parts.current.knob = el;
                }}
              />
            </span>,
          )}
          {layer(
            "slider",
            4,
            <span className="morph-slider">
              <span
                className="morph-fill"
                ref={(el) => {
                  parts.current.fill = el;
                }}
              />
              <span
                className="morph-thumb"
                ref={(el) => {
                  parts.current.thumb = el;
                }}
              />
            </span>,
          )}
          {layer(
            "chart",
            5,
            <span className="morph-chart">
              {[38, 62, 48, 86, 70].map((v, i) => (
                <span
                  key={v}
                  className={`morph-bar${i === 3 ? " is-hot" : ""}`}
                  style={{ height: `${v}%` }}
                  ref={(el) => {
                    parts.current.bars = parts.current.bars ?? [];
                    parts.current.bars[i] = el;
                  }}
                />
              ))}
              <span
                className="morph-tip"
                ref={(el) => {
                  parts.current.tip = el;
                }}
              >
                +18%
              </span>
            </span>,
          )}
          {layer(
            "toast",
            6,
            <span className="morph-toast">
              <span className="morph-toast-dot" />
              Shipped
            </span>,
          )}
        </div>
        <span className="morph-ripple" ref={rippleRef} />
        <svg className="morph-cursor" ref={cursorRef} viewBox="0 0 20 20" width="20" height="20">
          <path
            d="M3 2l13 7.2-5.6 1.4L8 16.4z"
            fill="#1a1815"
            stroke="#fff"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {!reduce && (
        <button
          type="button"
          className="morph-pause"
          aria-label={paused ? "Play animation" : "Pause animation"}
          aria-pressed={paused}
          onClick={() => setPaused((x) => !x)}
        >
          {paused ? (
            <svg width="10" height="10" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M4 2v10l8-5-8-5z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 2h3v10H3zM8 2h3v10H8z" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </div>
  );
}
