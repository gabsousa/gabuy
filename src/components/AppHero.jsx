import { Link } from "react-router-dom";

function AppHero({
  eyebrow,
  title,
  description,
  supportingText,
  primaryAction,
  secondaryAction,
  stats = [],
  visualLabel,
  visualTitle,
  visualDescription,
  visualHighlights = [],
  theme = "default",
}) {
  return (
    <section className={`app-hero app-hero--${theme}`}>
      <div className="app-hero__content">
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="app-hero__lead">{description}</p>
        {supportingText ? <p>{supportingText}</p> : null}

        <div className="hero-actions">
          <Link className="button button--primary" to={primaryAction.to}>
            {primaryAction.label}
          </Link>
          <Link className="button button--soft-light" to={secondaryAction.to}>
            {secondaryAction.label}
          </Link>
        </div>

        {stats.length ? (
          <ul className="app-hero__stats" aria-label="Destaques do produto">
            {stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <aside className="app-hero__visual" aria-label="Visão geral do Liboo">
        <div className="app-visual-card app-visual-card--main">
          <span className="eyebrow eyebrow--accent">{visualLabel}</span>
          <h2>{visualTitle}</h2>
          <p>{visualDescription}</p>
          <div className="app-visual-progress" aria-hidden="true">
            <span />
          </div>
        </div>

        <div className="app-visual-card app-visual-card--floating">
          <p className="app-visual-card__title">Fluxo do leitor</p>
          <ul className="app-visual-list">
            {visualHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </aside>
    </section>
  );
}

export default AppHero;
