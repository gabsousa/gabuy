import { Link } from "react-router-dom";

function AppCTASection({ eyebrow, title, description, actions, links = [] }) {
  return (
    <section className="app-cta">
      <div className="app-cta__content">
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>

        <div className="hero-actions">
          {actions.map((action) => (
            <Link
              key={action.label}
              className={action.variant === "ghost" ? "button button--soft-light" : "button button--primary"}
              to={action.to}
            >
              {action.label}
            </Link>
          ))}
        </div>
      </div>

      {links.length ? (
        <nav className="app-cta__links" aria-label="Links institucionais do Liboo">
          {links.map((link) => (
            <Link key={link.to} to={link.to}>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
      ) : null}
    </section>
  );
}

export default AppCTASection;
