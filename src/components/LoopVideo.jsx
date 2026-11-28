import AmbientVideo from "./AmbientVideo.jsx";

/**
 * Clipe de interface dentro de um layout que já desenha a própria moldura.
 * Parece animação: mudo, em loop, sem botões, só se mexe quando é o foco.
 */
export default function LoopVideo({ src, poster, label }) {
  return <AmbientVideo sources={[{ src, type: "video/mp4" }]} poster={poster} alt={label} />;
}
