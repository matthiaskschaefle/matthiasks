import AmbientVideo from "./AmbientVideo.jsx";

/**
 * The film of a project. `still` keeps it to the poster, for the small
 * "Next project" card.
 */
export default function ProjectMedia({ project, still = false }) {
  const { src, ...video } = project.video;
  if (!still) {
    return <AmbientVideo {...video} sources={[{ src, type: "video/mp4" }]} autoPlay />;
  }
  return (
    <img
      src={video.poster}
      alt=""
      width={video.width}
      height={video.height}
      loading="lazy"
      decoding="async"
    />
  );
}
