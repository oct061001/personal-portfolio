interface SectionHeadingProps {
  id: string;
  index: string;
  title: string;
  description?: string;
}

export function SectionHeading({ id, index, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div className="section-heading__eyebrow">
        <span className="mono-index" aria-hidden="true">
          {index}
        </span>
        <span className="section-heading__rule" aria-hidden="true" />
      </div>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {description ? <p className="section-heading__desc">{description}</p> : null}
    </div>
  );
}
