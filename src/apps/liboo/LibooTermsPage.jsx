import LegalPageLayout from "../../components/LegalPageLayout";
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

      <LegalPageLayout
        app={liboo}
        eyebrow="Termos do Liboo"
        title="As regras do produto agora tambem pertencem ao universo visual do app."
        description="A pagina continua focada em clareza institucional, mas com uma camada de identidade que faz o usuario sentir que ainda esta dentro da home do Liboo."
      >
        <LegalDocument
          className="legal-document--app"
          title="Termos de Uso do Liboo"
          summary="Estas condições definem diretrizes básicas de uso, responsabilidades e limites aplicáveis ao aplicativo."
          updatedAt={liboo.legalUpdatedAt}
          sections={libooTermsSections}
        />
      </LegalPageLayout>
    </>
  );
}

export default LibooTermsPage;
