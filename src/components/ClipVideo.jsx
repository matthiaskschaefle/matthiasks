import { useEffect, useRef, useState } from "react";
import { registerFocus } from "../lib/focusMotion.js";

const HOLD_MS = 1100; // the last frame stays readable before the loop restarts
const FADE_MS = 350; // same as the opacity transition in index.css

/**
 * A silent loop of one part of a video, optionally framed on part of the
 * picture. The still image sits underneath and is what people see before the
 * video plays, with reduced motion, and while the loop goes back to its start.
 *
 * `crop` is { scale, x, y }: the zoom, and the top left corner of the visible
 * area as a fraction of the full picture. `still` is already framed that way.
 */
export default function ClipVideo({ src, start = 0, end, crop, still, alt }) {
  const ref = useRef(null);
  const [reduced] = useState(
    () =>
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    let focused = false;
    let raf = 0;
    let timer = 0;

    const show = (on) => video.classList.toggle("is-on", on);
    const play = () => {
      const attempt = video.play();
      if (attempt?.catch) attempt.catch(() => {});
    };
    const rewind = () => {
      timer = 0;
      video.currentTime = start;
      if (focused) play();
    };
    const tick = () => {
      raf = 0;
      if (video.paused) return;
      if (video.currentTime >= end) {
        video.pause();
        timer = window.setTimeout(() => {
          show(false);
          timer = window.setTimeout(rewind, FADE_MS);
        }, HOLD_MS);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const onPlaying = () => {
      show(true);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    video.addEventListener("playing", onPlaying);

    const unregister = registerFocus(
      video,
      () => {
        focused = true;
        if (timer) return; // the loop is between two rounds and restarts itself
        if (video.currentTime < start || video.currentTime >= end) video.currentTime = start;
        play();
      },
      () => {
        focused = false;
        video.pause();
      },
    );
    // Autoplay can be blocked (low power mode): try again on the next touch.
    const retry = () => focused && !timer && video.paused && play();
    document.addEventListener("touchend", retry, { passive: true });

    return () => {
      unregister();
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      video.removeEventListener("playing", onPlaying);
      document.removeEventListener("touchend", retry);
    };
  }, [start, end]);

  const frame = crop && {
    width: `${crop.scale * 100}%`,
    height: `${crop.scale * 100}%`,
    left: `${-crop.x * crop.scale * 100}%`,
    top: `${-crop.y * crop.scale * 100}%`,
  };

  return (
    <div className="clip-video">
      <img className="clip-video__still" src={still} alt={alt} width="1280" height="720" />
      {!reduced && (
        <video
          ref={ref}
          className="clip-video__video"
          style={frame}
          muted
          playsInline
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
