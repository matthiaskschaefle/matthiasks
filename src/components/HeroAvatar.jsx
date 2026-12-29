import { useEffect, useRef, useState } from "react";

/*
 * The clay figure typing in the home hero, next to his dog Nicolas. The poster is part of the page's
 * HTML and stays when the visitor asks for less motion or data, or when WebGL
 * is missing or slow. Otherwise the 3D scene loads once the page is idle and
 * fades in over it, in the same view.
 */
export default function HeroAvatar() {
  const canvasHost = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const host = canvasHost.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!host || motion.matches || navigator.connection?.saveData) return undefined;

    // A canvas of its own per mount: a disposed WebGL context cannot be reused.
    const canvas = document.createElement("canvas");
    host.append(canvas);
    let avatar = null;
    let cancelled = false;

    const showPoster = () => setLive(false);
    canvas.addEventListener("webglcontextlost", showPoster);

    const load = async () => {
      try {
        const { mountAvatar } = await import("@/lib/avatarScene");
        if (cancelled) return;
        const mounted = await mountAvatar(canvas);
        if (cancelled) mounted?.dispose();
        else if (mounted) {
          avatar = mounted;
          setLive(true);
        }
      } catch (error) {
        // The poster already shows the same picture.
        console.warn("Hero avatar: 3D not available", error);
      }
    };

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(load, { timeout: 1500 })
      : window.setTimeout(load, 300);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      canvas.removeEventListener("webglcontextlost", showPoster);
      avatar?.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div className="hero-avatar" data-live={live || undefined} data-no-reveal>
      <img
        className="hero-avatar__poster"
        src="/assets/portfolio/2026/12/avatar-poster.webp"
        alt="Clay figure of Matthias, with round glasses, a moustache and a green sweater, typing on a laptop next to his cream German Spitz, Nicolas"
        width="1200"
        height="1200"
        fetchPriority="high"
      />
      <div className="hero-avatar__canvas" ref={canvasHost} aria-hidden="true" />
    </div>
  );
}
