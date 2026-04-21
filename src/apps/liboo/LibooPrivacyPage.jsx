import LegalPageLayout from "../../components/LegalPageLayout";
import LegalDocument from "../../components/LegalDocument";
import PageMeta from "../../components/PageMeta";
import { findAppBySlug } from "../../config/apps";
import { libooPrivacySections } from "./libooContent";

const liboo = findAppBySlug("liboo");

function LibooPrivacyPage() {
  return (
    <>
      <PageMeta
        title="Liboo Privacy"
        description="Política de Privacidade."
      />

      
        <LegalDocument
          className="legal-document--app"
          title="Política de Privacidade do Liboo"
          summary="Este documento reúne os principais compromissos de transparência e proteção de dados relacionados ao uso do aplicativo."
          updatedAt={liboo.legalUpdatedAt}
          sections={libooPrivacySections}
        />
    </>
  );
}

export default LibooPrivacyPage;
