import { Link } from "react-router-dom";

function LegalPageLayout({ app, eyebrow, title, description, children }) {
  return (
    <div className="app-subsite app-subsite--liboo">
      <section className="container page-section page-section--app">
        <div className="app-subsite-banner">
          <div className="app-subsite-banner__intro">
            <Link className="app-subsite-banner__back" to={app.routes.detail}>
              Voltar para a home do Liboo
            </Link>
            <span className="eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>

          <nav className="app-subsite-banner__nav" aria-label="Navegação institucional do Liboo">
            <Link to={app.routes.detail}>Visão geral</Link>
            <Link to={app.routes.privacy}>Privacidade</Link>
            <Link to={app.routes.terms}>Termos</Link>
            <Link to={app.routes.support}>Suporte</Link>
          </nav>
        </div>

        {children}
      </section>
    </div>
  );
}

export default LegalPageLayout;
