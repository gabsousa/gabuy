import LegalDocument from "../../components/LegalDocument";
import PageMeta from "../../components/PageMeta";
import { findAppBySlug } from "../../config/apps";
import { libooTermsSections } from "./libooContent";

const liboo = findAppBySlug("liboo");

function LibooTermsPage() {
  return (
    <>
      <PageMeta
        title="Liboo Terms"
        description="Termos de Uso institucionais do aplicativo Liboo."
      />

      <section className="container page-section">
        <LegalDocument
          title="Termos de Uso do Liboo"
          summary="Estas condições definem diretrizes básicas de uso, responsabilidades e limites aplicáveis ao aplicativo."
          updatedAt={liboo.legalUpdatedAt}
          sections={libooTermsSections}
        />
      </section>
    </>
  );
}

export default LibooTermsPage;
