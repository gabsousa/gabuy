import { Link } from "react-router-dom";
import PageMeta from "../../components/PageMeta";
import { libooSupportContent } from "./libooContent";

function LibooSupportPage() {
  return (
    <>
      <PageMeta
        title="Liboo Support"
        description="Página de suporte institucional do aplicativo Liboo."
      />

      <section className="container page-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Suporte</span>
            <h1>Canal oficial do Liboo</h1>
          </div>
          <p>{libooSupportContent.summary}</p>
        </div>

        <div className="support-grid">
          {libooSupportContent.channels.map((channel) => {
            const isExternal = channel.actionHref.startsWith("mailto:");

            return (
              <article key={channel.title} className="support-card">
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
      </section>
    </>
  );
}

export default LibooSupportPage;
