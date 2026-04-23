import { libooFeatureGrid } from "../libooContent";
import LibooIcon from "./LibooIcon";

function ProductGridSection() {
  return (
    <section className="liboo-section">
      <div className="liboo-container">
        <div className="liboo-section-heading">
          <h2>Tudo o que voce precisa para aproveitar mais suas leituras</h2>
        </div>

        <div className="liboo-feature-grid">
          {libooFeatureGrid.map((item) => (
            <article key={item.title} className="liboo-card liboo-feature-grid__item">
              <LibooIcon name={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductGridSection;
