import AmbientVideo from "../AmbientVideo.jsx";

/**
 * VideoFigure: gravação de um fluxo de interface que parece animação. Mudo, em
 * loop, sem botões; só se mexe quando é o foco da tela (src/lib/focusMotion.js).
 * Com reduced motion fica o pôster parado.
 *
 * `ratio` (ex.: "9 / 19.5") reserva o espaço: zero CLS.
 */
export default function VideoFigure({
  src,
  poster,
  label,
  ratio = "9 / 19.5",
  caption,
  className = "",
}) {
  return (
    <figure className={`ms-video ${className}`.trim()}>
      <div className="ms-video__frame" style={{ aspectRatio: ratio }}>
        <AmbientVideo
          className="ms-video__video"
          sources={[{ src, type: src.endsWith(".webm") ? "video/webm" : "video/mp4" }]}
          poster={poster}
          alt={label}
        />
      </div>
      {caption && (
        <figcaption className="ms-figure__caption">
          {caption.kicker && <span className="ms-figure__kicker">{caption.kicker}</span>}
          <span className="ms-figure__text">{caption.text}</span>
        </figcaption>
      )}
    </figure>
  );
}
