import { Link } from "react-router-dom";
import AppCTASection from "../../components/AppCTASection";
import AppHero from "../../components/AppHero";
import FAQSection from "../../components/FAQSection";
import FeatureSection from "../../components/FeatureSection";
import PageMeta from "../../components/PageMeta";
import { findAppBySlug } from "../../config/apps";
import {
  libooBenefits,
  libooCta,
  libooFaqs,
  libooFeatures,
  libooHeroStats,
  libooHighlights,
  libooHowItWorks,
  libooOverview,
} from "./libooContent";

const liboo = findAppBySlug("liboo");

function LibooPage() {
  return (
    <>
      <PageMeta
        title="Liboo"
        description="Conheça o Liboo, aplicativo do ecossistema gabuy com páginas legais e suporte organizados."
      />

      <div className="app-subsite app-subsite--liboo">
        <section className="container page-section page-section--app">
          <AppHero
            theme="liboo"
            eyebrow="Mini-site oficial do Liboo"
            title={libooOverview.title}
            description={libooOverview.subtitle}
            supportingText={libooOverview.description}
            primaryAction={{
              label: "Falar com suporte",
              to: liboo.routes.support,
            }}
            secondaryAction={{
              label: "Ver documentos legais",
              to: liboo.routes.privacy,
            }}
            stats={libooHeroStats}
            visualLabel="Fluxo do produto"
            visualTitle="Uma experiencia feita para organizar, ler e lembrar."
            visualDescription="Biblioteca, progresso, notas e leitura convivem no mesmo ambiente para que cada livro tenha lugar, contexto e continuidade."
            visualHighlights={libooOverview.highlights}
          />
        </section>

        <section className="container page-section page-section--app">
          <FeatureSection
            eyebrow="Beneficios principais"
            title="O Liboo foi desenhado para leitores que querem visao, ritmo e memoria."
            description="A proposta e simplificar a relacao com a propria biblioteca sem reduzir a experiencia a uma lista de livros."
            items={libooBenefits}
          />
        </section>

        <section className="container page-section page-section--app">
          <FeatureSection
            eyebrow="Recursos"
            title="Funcionalidades que ajudam a biblioteca a se comportar como produto, nao como arquivo."
            description="Os recursos combinam organizacao, leitura e acompanhamento para criar uma jornada mais coerente para quem le com frequencia."
            items={libooFeatures}
          />
        </section>

        <section className="container page-section page-section--app">
          <FeatureSection
            eyebrow="Como funciona"
            title="Uma jornada simples, com menos atrito e mais continuidade."
            description="A estrutura do produto segue um fluxo facil de entender e manter: entrar, organizar, ler e registrar o que realmente importou."
            items={libooHowItWorks}
            variant="steps"
          />
        </section>

        <section className="container page-section page-section--app">
          <FeatureSection
            eyebrow="Destaques do produto"
            title="Uma home propria dentro do gabuy, com cara de app real."
            description="A experiencia do Liboo foi elevada para funcionar como sub-home do produto, mantendo consistencia com o hub principal sem perder personalidade."
            items={libooHighlights}
          />
        </section>

        <section className="container page-section page-section--app">
          <FAQSection
            eyebrow="FAQ"
            title="Perguntas frequentes sobre o Liboo"
            description="As respostas abaixo ajudam a situar o produto e reforcam a leitura institucional do mini-site."
            items={libooFaqs}
          />
        </section>

        <section className="container page-section page-section--app">
          <div className="section-heading section-heading--stacked">
            <div>
              <span className="eyebrow">Institucional</span>
              <h2>Privacidade, termos e suporte continuam a um passo da experiencia principal.</h2>
            </div>
            <p>
              O Liboo tem uma home propria, mas continua conectado ao ecossistema do gabuy com
              paginas legais e canal de suporte facilmente acessiveis.
            </p>
          </div>

          <div className="link-grid link-grid--app">
            <Link className="resource-card resource-card--app" to={liboo.routes.privacy}>
              <span className="app-card-kicker">Privacidade</span>
              <h3>Politica de Privacidade</h3>
              <p>Veja como o app trata analytics, anuncios, configuracoes remotas e feedback.</p>
            </Link>
            <Link className="resource-card resource-card--app" to={liboo.routes.terms}>
              <span className="app-card-kicker">Termos</span>
              <h3>Termos de Uso</h3>
              <p>Consulte regras de uso, responsabilidade sobre conteudo EPUB e assinatura Premium.</p>
            </Link>
            <Link className="resource-card resource-card--app" to={liboo.routes.support}>
              <span className="app-card-kicker">Suporte</span>
              <h3>Canal oficial do produto</h3>
              <p>Entre em contato e acompanhe a estrutura que vai evoluir para uma central de ajuda.</p>
            </Link>
          </div>
        </section>

        <section className="container page-section page-section--app">
          <AppCTASection
            eyebrow={libooCta.eyebrow}
            title={libooCta.title}
            description={libooCta.description}
            actions={libooCta.actions}
            links={libooCta.links}
          />
        </section>
      </div>
    </>
  );
}

export default LibooPage;
