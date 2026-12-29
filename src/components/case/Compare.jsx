import Figure from "../mockups/Figure.jsx";

/**
 * Before and after, side by side on wide screens and stacked on phones.
 * Each side is an image ({ src, alt, text }) or, when the old state has no
 * picture, a short list ({ items }). `ratio` crops both images to one shape.
 */
function Side({ label, side }) {
  return (
    <div className="case-compare__side">
      <p className="case-compare__label">{label}</p>
      {side.src ? (
        <Figure src={side.src} alt={side.alt} zoom caption={{ text: side.text }} />
      ) : (
        <ul className="case-compare__list">
          {side.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Compare({ before, after, ratio, narrow = false }) {
  return (
    <div
      className={`case-compare${ratio ? " case-compare--crop" : ""}${narrow ? " case-compare--narrow" : ""}`}
      style={ratio ? { "--compare-ratio": ratio } : undefined}
    >
      <Side label="Before" side={before} />
      <Side label="After" side={after} />
    </div>
  );
}
