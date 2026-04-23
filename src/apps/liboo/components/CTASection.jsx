import { Link } from "react-router-dom";
import { libooFinalCta } from "../libooContent";
import LibooIcon from "./LibooIcon";

function CTASection() {
  return (
    <section id="cta-final" className="liboo-section">
      <div className="liboo-container">
        <div className="liboo-final-cta">
          <div className="liboo-final-cta__copy">
            <div className="liboo-final-cta__badge">
              <LibooIcon name="open-book" />
            </div>
            <div>
              <h2>{libooFinalCta.title}</h2>
              <p>{libooFinalCta.description}</p>
            </div>
          </div>

          <div className="liboo-final-cta__actions">
            <Link className="liboo-button liboo-button--primary" to={libooFinalCta.primaryAction.href}>
              <LibooIcon name="download" />
              <span>{libooFinalCta.primaryAction.label}</span>
            </Link>
            <Link className="liboo-button liboo-button--secondary" to={libooFinalCta.secondaryAction.href}>
              <span>{libooFinalCta.secondaryAction.label}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
