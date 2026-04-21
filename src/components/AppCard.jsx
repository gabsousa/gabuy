import { Link } from "react-router-dom";

function AppCard({ app, featured = false }) {
  return (
    <article className={featured ? "app-card app-card--featured" : "app-card"}>
      <div className="app-card__header">
        <span className="eyebrow">{app.category}</span>
        <span className="pill">{app.status}</span>
      </div>

      <div className="app-card__content">
        <h3>{app.name}</h3>
        <p>{app.summary}</p>
      </div>

      <ul className="feature-list" aria-label={`Destaques do ${app.name}`}>
        {app.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <div className="app-card__actions">
        <Link className="button button--primary" to={app.routes.detail}>
          Ver app
        </Link>
        <Link className="button button--ghost" to={app.routes.support}>
          Suporte
        </Link>
      </div>
    </article>
  );
}

export default AppCard;
