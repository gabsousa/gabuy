function LegalDocument({ title, summary, updatedAt, sections, className = "" }) {
  return (
    <section className={`legal-document ${className}`.trim()}>
      <header className="page-hero page-hero--compact">
        <div className="page-hero__content">
          <span className="eyebrow">Documento legal</span>
          <h1>{title}</h1>
          <p>{summary}</p>
        </div>
        <div className="page-hero__aside legal-meta">
          <span>Atualizado em</span>
          <strong>{updatedAt}</strong>
        </div>
      </header>

      <div className="legal-stack">
        {sections.map((section) => (
          <section key={section.title} className="legal-section" aria-labelledby={section.id}>
            <h2 id={section.id}>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}

export default LegalDocument;
