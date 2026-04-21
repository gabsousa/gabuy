import { Link } from "react-router-dom";
import PageMeta from "../../components/PageMeta";
import { findAppBySlug } from "../../config/apps";
import { libooOverview } from "./libooContent";

const liboo = findAppBySlug("liboo");

function LibooPage() {
  return (
    <>
      <PageMeta
        title="Liboo"
        description="Conheça o Liboo, aplicativo do ecossistema gabuy com páginas legais e suporte organizados."
      />

      <section className="container page-section">
        <div className="page-hero">
          <div className="page-hero__content">
            <span className="eyebrow">{liboo.category}</span>
            <h1>{libooOverview.title}</h1>
            <p>{libooOverview.subtitle}</p>
            <p>{libooOverview.description}</p>
            <div className="hero-actions">
              <Link className="button button--primary" to={liboo.routes.support}>
                Falar com suporte
              </Link>
              <Link className="button button--ghost" to={liboo.routes.privacy}>
                Ver privacidade
              </Link>
            </div>
          </div>

          <aside className="page-hero__aside detail-card">
            <span className="eyebrow">Estrutura do app</span>
            <h2>{liboo.status}</h2>
            <ul className="feature-list">
              {libooOverview.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="container page-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Links úteis</span>
            <h2>Documentação e canais oficiais</h2>
          </div>
          <p>
            As páginas institucionais do Liboo ficam isoladas do restante do site, mas seguem o
            mesmo layout e padrão visual do ecossistema gabuy.
          </p>
        </div>

        <div className="link-grid">
          <Link className="resource-card" to={liboo.routes.privacy}>
            <h3>Política de Privacidade</h3>
            <p>Saiba como dados podem ser tratados, protegidos e gerenciados no contexto do app.</p>
          </Link>
          <Link className="resource-card" to={liboo.routes.terms}>
            <h3>Termos de Uso</h3>
            <p>Entenda regras de uso, responsabilidades e limitações relacionadas ao aplicativo.</p>
          </Link>
          <Link className="resource-card" to={liboo.routes.support}>
            <h3>Suporte</h3>
            <p>Canal direto de contato, preparado para evoluir para uma central de ajuda.</p>
          </Link>
        </div>
      </section>
    </>
  );
}

export default LibooPage;
