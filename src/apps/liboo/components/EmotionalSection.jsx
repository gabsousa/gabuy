import { libooEmotionalHighlight } from "../libooContent";
import LibooIcon from "./LibooIcon";

function EmotionalSection() {
  return (
    <section id="sobre" className="liboo-section">
      <div className="liboo-container">
        <div className="liboo-emotional">
          <div className="liboo-emotional__image" aria-hidden="true">
            <div className="liboo-mug">
              <LibooIcon name="open-book" />
            </div>
            <div className="liboo-book-stack">
              <span />
              <span />
            </div>
          </div>

          <div className="liboo-emotional__copy">
            <h2>{libooEmotionalHighlight.title}</h2>
            <p>{libooEmotionalHighlight.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EmotionalSection;
