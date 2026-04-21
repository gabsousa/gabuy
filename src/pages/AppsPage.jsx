import AppCard from "../components/AppCard";
import PageMeta from "../components/PageMeta";
import { apps } from "../config/apps";

function AppsPage() {
  return (
    <>
      <PageMeta
        title="Apps"
        description="Catálogo de aplicativos publicados dentro do ecossistema gabuy."
      />

      <section className="container page-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Catálogo</span>
            <h1>Apps publicados</h1>
          </div>
          <p>
            A arquitetura foi organizada para que cada novo app entre com sua própria pasta,
            conteúdo e rotas legais, sem duplicar layout ou navegação.
          </p>
        </div>

        <div className="app-grid">
          {apps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </section>
    </>
  );
}

export default AppsPage;
