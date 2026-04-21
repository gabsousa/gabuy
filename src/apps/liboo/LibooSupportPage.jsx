import { Link } from "react-router-dom";
import FeatureSection from "../../components/FeatureSection";
import LegalPageLayout from "../../components/LegalPageLayout";
import PageMeta from "../../components/PageMeta";
import { findAppBySlug } from "../../config/apps";
import { libooSupportContent } from "./libooContent";

const liboo = findAppBySlug("liboo");

function LibooSupportPage() {
  return (
    <>
      <PageMeta
        title="Liboo Support"
        description="Página de suporte institucional do aplicativo Liboo."
      />

      <LegalPageLayout
        app={liboo}
        eyebrow="Suporte do Liboo"
        title="Canal oficial do produto, ja integrado ao mini-site."
        description="A experiencia de suporte continua institucional, mas agora conversa visualmente com a home do app e com as paginas legais."
      >
        <div className="support-stack">
          <div className="section-heading section-heading--stacked section-heading--app">
            <div>
              <span className="eyebrow">Atendimento</span>
              <h2>Canal oficial do Liboo</h2>
            </div>
            <p>{libooSupportContent.summary}</p>
          </div>

          <p className="support-intro">{libooSupportContent.intro}</p>

          <FeatureSection
            eyebrow="O que voce encontra aqui"
            title="Um ponto de contato claro para produto, assuntos legais e evolucao futura da ajuda."
            description="A pagina foi pensada para funcionar agora como canal direto e, depois, crescer sem perder identidade."
            items={libooSupportContent.expectations}
          />

          <div className="support-grid support-grid--app">
            {libooSupportContent.channels.map((channel) => {
              const isExternal = channel.actionHref.startsWith("mailto:");

              return (
                <article key={channel.title} className="support-card support-card--app">
                  <span className="app-card-kicker">Contato</span>
                  <h2>{channel.title}</h2>
                  <p>{channel.description}</p>
                  {isExternal ? (
                    <a className="button button--primary" href={channel.actionHref}>
                      {channel.actionLabel}
                    </a>
                  ) : (
                    <Link className="button button--primary" to={channel.actionHref}>
                      {channel.actionLabel}
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </LegalPageLayout>
    </>
  );
}

export default LibooSupportPage;
