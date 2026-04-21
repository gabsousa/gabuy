function FAQSection({ eyebrow, title, description, items }) {
  return (
    <section className="app-section">
      <div className="section-heading section-heading--stacked">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        <p>{description}</p>
      </div>

      <div className="faq-list">
        {items.map((item) => (
          <details key={item.question} className="faq-item">
            <summary className="faq-item__summary">
              <span>{item.question}</span>
            </summary>
            <div className="faq-item__content">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export default FAQSection;
