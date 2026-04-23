import { libooHowItWorks } from "../libooContent";
import LibooIcon from "./LibooIcon";
import PhoneMockup from "./PhoneMockup";

function HowItWorksSection() {
  return (
    <section id="como-funciona" className="liboo-section">
      <div className="liboo-container">
        <div className="liboo-section-heading">
          <h2>Como o Liboo funciona</h2>
        </div>

        <div className="liboo-steps">
          {libooHowItWorks.map((item, index) => (
            <article
              key={item.number}
              className={index % 2 === 0 ? "liboo-step-card" : "liboo-step-card liboo-step-card--reverse"}
            >
              <div className="liboo-step-card__visual">
                <PhoneMockup variant={item.mockup} />
              </div>

              <div className="liboo-step-card__copy">
                <span className="liboo-step-card__number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <div className="liboo-step-card__illustration" aria-hidden="true">
                <LibooIcon name={item.illustration} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
