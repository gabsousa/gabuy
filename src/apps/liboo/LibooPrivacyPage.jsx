import { Link } from "react-router-dom";
import LegalDocument from "../../components/LegalDocument";
import PageMeta from "../../components/PageMeta";
import { findAppBySlug } from "../../config/apps";
import LibooShell from "./LibooShell";
import { libooPrivacySections } from "./libooContent";

const liboo = findAppBySlug("liboo");

function LibooPrivacyPage() {
  return (
    <>
      <PageMeta
        title="Liboo Privacy"
        description="Política de Privacidade."
      />

      <LibooShell>
        <section className="liboo-subpage">
          <div className="liboo-container liboo-subpage__inner">
            <div className="liboo-subpage-hero">
              <div>
                <span className="liboo-kicker">Privacidade</span>
                <h1>Política de Privacidade do Liboo</h1>
                <p>
                  Transparência, clareza e proteção de dados continuam centrais para a experiência
                  do app. O conteúdo jurídico abaixo permanece intacto e integrado ao mini-site.
                </p>
              </div>

              <nav className="liboo-subpage-links" aria-label="Navegação institucional do Liboo">
                <Link to="/apps/liboo#recursos">Recursos</Link>
                <Link to="/apps/liboo#sobre">Sobre</Link>
                <Link to="/apps/liboo/terms">Termos</Link>
                <Link to="/apps/liboo/support">Suporte</Link>
              </nav>
            </div>

            <div className="liboo-legal-wrap">
              <LegalDocument
                className="legal-document--app"
                title="Política de Privacidade do Liboo"
                summary="Este documento reúne os principais compromissos de transparência e proteção de dados relacionados ao uso do aplicativo."
                updatedAt={liboo.legalUpdatedAt}
                sections={libooPrivacySections}
              />
            </div>
          </div>
        </section>
      </LibooShell>
    </>
  );
}

export default LibooPrivacyPage;
