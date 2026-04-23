import { libooBenefits } from "../libooContent";
import LibooIcon from "./LibooIcon";

function FeaturesSection() {
  return (
    <section id="recursos" className="liboo-section liboo-section--overlap">
      <div className="liboo-container">
        <div className="liboo-benefits">
          {libooBenefits.map((item) => (
            <article key={item.title} className="liboo-card liboo-benefit-card">
              <LibooIcon name={item.icon} />
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
