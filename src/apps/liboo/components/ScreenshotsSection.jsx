import { libooScreenshots } from "../libooContent";
import PhoneMockup from "./PhoneMockup";

function ScreenshotsSection() {
  return (
    <section className="liboo-section">
      <div className="liboo-container">
        <div className="liboo-section-heading">
          <h2>Seu mundo de leitura em um so lugar</h2>
        </div>

        <div className="liboo-screenshot-grid">
          {libooScreenshots.map((item) => (
            <article key={item.title} className="liboo-screenshot-card">
              <PhoneMockup variant={item.mockup} />
              <p>{item.title}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ScreenshotsSection;
