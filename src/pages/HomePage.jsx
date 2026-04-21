import { Link } from "react-router-dom";
import AppCard from "../components/AppCard";
import PageMeta from "../components/PageMeta";
import { apps, featuredApp } from "../config/apps";

function HomePage() {
  return (
    <>
      <PageMeta
        title="Home"
        description="Conheça a plataforma gabuy e descubra o Liboo, o primeiro app do ecossistema."
      />

      <section className="container page-section">
        <div className="page-hero">
          <div className="page-hero__content">
            <span className="eyebrow">Plataforma oficial</span>
            <h1>gabuy organiza produtos digitais com uma base institucional pronta para crescer.</h1>
            <p>
              Este site centraliza aplicativos, páginas legais e pontos de contato em uma
              experiência consistente, clara e preparada para receber novos apps no futuro.
            </p>
            <div className="hero-actions">
              <Link className="button button--primary" to="/apps">
                Explorar apps
              </Link>
              <Link className="button button--ghost" to={featuredApp.routes.detail}>
                Conhecer Liboo
              </Link>
            </div>
          </div>

          <aside className="page-hero__aside spotlight-card" aria-label="Aplicativo em destaque">
            <span className="eyebrow">Em destaque</span>
            <h2>{featuredApp.name}</h2>
            <p>{featuredApp.highlight}</p>
            <ul className="spotlight-metrics">
              <li>
                <strong>01</strong>
                <span>App oficial lançado na estrutura</span>
              </li>
              <li>
                <strong>100%</strong>
                <span>Rotas legais e suporte organizados por produto</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="container page-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Ecossistema</span>
            <h2>Aplicativos publicados no gabuy</h2>
          </div>
          <p>
            Cada aplicativo segue o mesmo padrão estrutural: página institucional, rotas legais,
            suporte e dados centralizados em configuração.
          </p>
        </div>

        <div className="app-grid">
          {apps.map((app) => (
            <AppCard key={app.id} app={app} featured={app.id === featuredApp.id} />
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;
