import { Link } from "react-router-dom";
import PageMeta from "../../components/PageMeta";
import { findAppBySlug } from "../../config/apps";
import LibooShell from "./LibooShell";
import { libooSupportContent } from "./libooContent";
import LibooIcon from "./components/LibooIcon";

const liboo = findAppBySlug("liboo");

function LibooSupportPage() {
  return (
    <>
      <PageMeta
        title="Liboo Support"
        description="Página de suporte institucional do aplicativo Liboo."
      />

      <LibooShell>
        <section className="liboo-subpage">
          <div className="liboo-container liboo-subpage__inner">
            <div className="liboo-subpage-hero">
              <div>
                <span className="liboo-kicker">Suporte</span>
                <h1>Canal oficial do Liboo</h1>
                <p>{libooSupportContent.summary}</p>
              </div>

              <nav className="liboo-subpage-links" aria-label="Navegação institucional do Liboo">
                <Link to="/apps/liboo#recursos">Recursos</Link>
                <Link to="/apps/liboo#sobre">Sobre</Link>
                <Link to="/apps/liboo/privacy">Privacidade</Link>
                <Link to="/apps/liboo/terms">Termos</Link>
              </nav>
            </div>

            <div className="liboo-support-wrap">
              <p className="support-intro">{libooSupportContent.intro}</p>

              <div className="liboo-support-grid">
                {libooSupportContent.expectations.map((item) => (
                  <article key={item.title} className="liboo-support-card">
                    <LibooIcon name={item.icon} />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>

              <div className="liboo-support-grid liboo-support-actions">
                {libooSupportContent.channels.map((channel) => {
                  const isExternal = channel.actionHref.startsWith("mailto:");

                  return (
                    <article key={channel.title} className="liboo-support-card">
                      <LibooIcon name="message" />
                      <h3>{channel.title}</h3>
                      <p>{channel.description}</p>
                      {isExternal ? (
                        <a className="liboo-button liboo-button--primary" href={channel.actionHref}>
                          {channel.actionLabel}
                        </a>
                      ) : (
                        <Link className="liboo-button liboo-button--primary" to={channel.actionHref}>
                          {channel.actionLabel}
                        </Link>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </LibooShell>
    </>
  );
}

export default LibooSupportPage;
