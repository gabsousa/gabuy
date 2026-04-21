function FeatureSection({
  eyebrow,
  title,
  description,
  items,
  variant = "default",
}) {
  return (
    <section className={`app-section app-section--${variant}`}>
      <div className="section-heading section-heading--stacked">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        <p>{description}</p>
      </div>

      <div className={`app-info-grid app-info-grid--${variant}`}>
        {items.map((item, index) => (
          <article key={item.title} className={`app-info-card app-info-card--${variant}`}>
            {variant === "steps" ? (
              <span className="app-step-index">{String(index + 1).padStart(2, "0")}</span>
            ) : item.kicker ? (
              <span className="app-card-kicker">{item.kicker}</span>
            ) : null}
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FeatureSection;
