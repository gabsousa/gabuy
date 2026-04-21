import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";

function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Página não encontrada"
        description="A rota acessada não existe no site institucional gabuy."
      />

      <section className="container page-section">
        <div className="empty-state">
          <span className="eyebrow">404</span>
          <h1>Página não encontrada</h1>
          <p>
            A rota solicitada não existe ou foi movida. Você pode voltar para a home ou explorar
            os aplicativos disponíveis.
          </p>
          <div className="hero-actions">
            <Link className="button button--primary" to="/">
              Voltar para início
            </Link>
            <Link className="button button--ghost" to="/apps">
              Ver apps
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default NotFoundPage;
