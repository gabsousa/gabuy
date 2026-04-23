import { libooFaqs } from "../libooContent";

function FAQSection() {
  return (
    <section className="liboo-section">
      <div className="liboo-container">
        <div className="liboo-section-heading">
          <h2>Perguntas frequentes</h2>
        </div>

        <div className="liboo-faq">
          {libooFaqs.map((item) => (
            <details key={item.question} className="liboo-faq__item">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
