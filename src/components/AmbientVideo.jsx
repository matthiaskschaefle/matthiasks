import { useEffect, useRef, useState } from "react";
import { registerFocus } from "../lib/focusMotion.js";

/**
 * Vídeo curto que se comporta como uma animação: mudo, em loop, sem controles
 * e sem botão. Toca enquanto está na tela e pausa quando sai.
 *
 * - Reduced motion: fica o pôster parado, nada se mexe.
 * - Autoplay bloqueado (modo economia do iPhone): fica o pôster, sem ícone de
 *   play, e tenta de novo no próximo toque na página.
 * - O card que envolve o vídeo é um link: o vídeo nunca pega o clique.
 */
export default function AmbientVideo({ sources, poster, alt, className = "", autoPlay = false }) {
  const ref = useRef(null);
  const [still] = useState(
    () =>
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (still) return undefined;
    const video = ref.current;
    if (!video) return undefined;
    let focused = false;
    const play = () => {
      const attempt = video.play();
      if (attempt?.catch) attempt.catch(() => {});
    };
    // Só toca quando é o foco da tela: um vídeo por vez.
    const unregister = registerFocus(
      video,
      () => {
        focused = true;
        play();
      },
      () => {
        focused = false;
        video.pause();
      },
    );
    const retry = () => focused && video.paused && play();
    document.addEventListener("touchend", retry, { passive: true });
    return () => {
      unregister();
      document.removeEventListener("touchend", retry);
    };
  }, [still]);

  return (
    <div className={`ambient-video ${className}`.trim()}>
      {still ? (
        <img src={poster} alt={alt} className="ambient-video__media" />
      ) : (
        <video
          ref={ref}
          className="ambient-video__media"
          poster={poster}
          autoPlay={autoPlay}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          aria-label={alt}
          tabIndex={-1}
        >
          {sources.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>
      )}
    </div>
  );
}
