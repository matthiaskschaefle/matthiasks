import AmbientVideo from "./AmbientVideo.jsx";
import { getImageDims } from "./mockups/imageDims.js";

/**
 * The picture of a project: its film, a photo, or a page in a browser
 * frame. `still` keeps it to the image, for the small "Next project" card.
 */
export default function ProjectMedia({ project, still = false }) {
  if (project.video && !still) {
    const { src, ...video } = project.video;
    return <AmbientVideo {...video} sources={[{ src, type: "video/mp4" }]} autoPlay />;
  }
  const src = project.video?.poster ?? project.still;
  const dims = project.video ?? getImageDims(src, "ProjectMedia");
  const image = (
    <img
      src={src}
      alt={still ? "" : project.alt}
      width={dims.width}
      height={dims.height}
      loading="lazy"
      decoding="async"
    />
  );
  return project.framed ? (
    <div className="project-stage">
      <div className="project-browser">
        <div className="project-browser__bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="project-browser__page">{image}</div>
      </div>
    </div>
  ) : (
    image
  );
}
