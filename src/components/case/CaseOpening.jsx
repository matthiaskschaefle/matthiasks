/**
 * The same opening for every main case: title, three points to scan, the
 * facts, the product itself, the numbers under it, and what I did.
 */
export default function CaseOpening({
  title,
  subtitle,
  points,
  facts,
  media,
  caption,
  stats,
  role,
  note,
}) {
  return (
    <header className="case-opening">
      <div className="case-opening__head">
        <h1 className="case-opening__title">{title}</h1>
        <p className="case-opening__subtitle">{subtitle}</p>
      </div>

      <dl className="case-points">
        {points.map(({ label, text }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>

      <dl className="case-facts">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <figure className="case-visual" data-no-reveal>
        {media}
        {caption ? <figcaption>{caption}</figcaption> : null}
      </figure>

      <dl className="case-stats" style={{ "--stats": stats.length }}>
        {stats.map(({ value, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <section className="case-role" aria-labelledby="my-role">
        <h2 id="my-role">My role</h2>
        <div>
          {role}
          {note ? <p className="case-role__note">{note}</p> : null}
        </div>
      </section>
    </header>
  );
}
