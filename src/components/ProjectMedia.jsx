import ClipVideo from "./ClipVideo.jsx";
import { getImageDims } from "./mockups/imageDims.js";

/**
 * The picture of a project: a product loop, a photo, or a page in a browser
 * frame. `still` keeps it to the image, for the small "Next project" card.
 */
export default function ProjectMedia({ project, still = false }) {
  if (project.video && !still) {
    return <ClipVideo {...project.video} still={project.still} alt={project.alt} />;
  }
  const dims = getImageDims(project.still, "ProjectMedia") ?? { width: 1280, height: 720 };
  const image = (
    <img
      src={project.still}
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
