import { Link } from "react-router-dom";
import { libooDownloadHref, libooHero } from "../libooContent";
import LibooIcon from "./LibooIcon";
import PhoneMockup from "./PhoneMockup";

function actionIsInternal(href) {
  return href.startsWith("/");
}

function HeroSection() {
  return (
    <section className="liboo-hero-section">
      <div className="liboo-container">
        <div className="liboo-hero">
          <div className="liboo-hero__copy">
            <span className="liboo-badge">
              <LibooIcon name="journey" />
              <span>{libooHero.badge}</span>
            </span>
            <h1>{libooHero.title}</h1>
            <p>{libooHero.description}</p>

            <div className="liboo-hero__actions">
              <Link className="liboo-button liboo-button--primary" to={libooDownloadHref}>
                <LibooIcon name="download" />
                <span>{libooHero.primaryAction.label}</span>
              </Link>

              {actionIsInternal(libooHero.secondaryAction.href) ? (
                <Link className="liboo-button liboo-button--secondary" to={libooHero.secondaryAction.href}>
                  <span>{libooHero.secondaryAction.label}</span>
                </Link>
              ) : (
                <a className="liboo-button liboo-button--secondary" href={libooHero.secondaryAction.href}>
                  <span>{libooHero.secondaryAction.label}</span>
                </a>
              )}
            </div>
          </div>

          <div className="liboo-hero__visual">
            <PhoneMockup variant="library" />

            <div className="liboo-floating-card liboo-floating-card--goal">
              <strong>{libooHero.floatingCards[0].title}</strong>
              <span>{libooHero.floatingCards[0].value}</span>
              <small>{libooHero.floatingCards[0].description}</small>
            </div>

            <div className="liboo-floating-card liboo-floating-card--review">
              <strong>{libooHero.floatingCards[1].title}</strong>
              <p>{libooHero.floatingCards[1].value}</p>
              <small>{libooHero.floatingCards[1].description}</small>
            </div>

            <div className="liboo-floating-card liboo-floating-card--quote">
              <strong>{libooHero.floatingCards[2].title}</strong>
              <span>{libooHero.floatingCards[2].value}</span>
              <small>{libooHero.floatingCards[2].description}</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
