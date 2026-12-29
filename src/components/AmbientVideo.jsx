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
 * - `autoPlay` é para os filmes dos projetos. O atributo faria o navegador baixar
 *   todos ao abrir a página, então o arquivo só entra quando o vídeo chega perto
 *   da tela.
 * - `width` e `height` são os do arquivo.
 */
export default function AmbientVideo({
  sources,
  poster,
  alt,
  className = "",
  autoPlay = false,
  width,
  height,
}) {
  const ref = useRef(null);
  const [still] = useState(
    () =>
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const [near, setNear] = useState(!autoPlay);

  useEffect(() => {
    if (still || near) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.some((entry) => entry.isIntersecting) && setNear(true),
      { rootMargin: "50% 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [still, near]);

  useEffect(() => {
    if (still) return undefined;
    const video = ref.current;
    if (!video) return undefined;
    let focused = false;
    // Quem decide o que toca é o foco: pause() impede o autoplay de começar sozinho.
    video.pause();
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
        <img
          src={poster}
          alt={alt}
          className="ambient-video__media"
          width={width}
          height={height}
        />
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
          width={width}
          height={height}
          aria-label={alt}
          tabIndex={-1}
        >
          {near && sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
        </video>
      )}
    </div>
  );
}
