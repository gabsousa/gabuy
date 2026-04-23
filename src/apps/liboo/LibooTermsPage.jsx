import { Link } from "react-router-dom";
import LegalDocument from "../../components/LegalDocument";
import PageMeta from "../../components/PageMeta";
import { findAppBySlug } from "../../config/apps";
import LibooShell from "./LibooShell";
import { libooTermsSections } from "./libooContent";

const liboo = findAppBySlug("liboo");

function LibooTermsPage() {
  return (
    <>
      <PageMeta
        title="Liboo Terms"
        description="Termos de Uso institucionais do aplicativo Liboo."
      />

      <LibooShell>
        <section className="liboo-subpage">
          <div className="liboo-container liboo-subpage__inner">
            <div className="liboo-subpage-hero">
              <div>
                <span className="liboo-kicker">Termos</span>
                <h1>Termos de Uso do Liboo</h1>
                <p>
                  A leitura continua mais leve no visual, mas os compromissos do produto seguem
                  organizados com clareza para uso institucional e consulta recorrente.
                </p>
              </div>

              <nav className="liboo-subpage-links" aria-label="Navegação institucional do Liboo">
                <Link to="/apps/liboo#recursos">Recursos</Link>
                <Link to="/apps/liboo#sobre">Sobre</Link>
                <Link to="/apps/liboo/privacy">Privacidade</Link>
                <Link to="/apps/liboo/support">Suporte</Link>
              </nav>
            </div>

            <div className="liboo-legal-wrap">
              <LegalDocument
                className="legal-document--app"
                title="Termos de Uso do Liboo"
                summary="Estas condições definem diretrizes básicas de uso, responsabilidades e limites aplicáveis ao aplicativo."
                updatedAt={liboo.legalUpdatedAt}
                sections={libooTermsSections}
              />
            </div>
          </div>
        </section>
      </LibooShell>
    </>
  );
}

export default LibooTermsPage;
