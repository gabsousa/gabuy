function PhoneMockup({ variant = "library" }) {
  return (
    <div className={`phone-mockup phone-mockup--${variant}`}>
      <div className="phone-mockup__device">
        <div className="phone-mockup__notch" />
        <div className="phone-mockup__screen">
          {variant === "library" && (
            <>
              <div className="mockup-topline">
                <span>Ola, Leticia!</span>
                <span>12</span>
              </div>
              <div className="mockup-book-card">
                <div className="mockup-book-cover" />
                <div className="mockup-book-meta">
                  <strong>E assim que acaba</strong>
                  <span>Leitura atual</span>
                  <div className="mockup-progress">
                    <span />
                  </div>
                </div>
              </div>
              <div className="mockup-stat-row">
                <div />
                <div />
                <div />
              </div>
              <div className="mockup-shelf-row">
                <div />
                <div />
                <div />
              </div>
            </>
          )}

          {variant === "add-book" && (
            <>
              <div className="mockup-topline">
                <span>Adicionar livro</span>
              </div>
              <div className="mockup-form-field" />
              <div className="mockup-form-field" />
              <div className="mockup-form-field" />
              <div className="mockup-form-field mockup-form-field--large" />
            </>
          )}

          {variant === "reading-list" && (
            <>
              <div className="mockup-tab-row">
                <span className="active">Atual</span>
                <span>Concluidas</span>
              </div>
              <div className="mockup-list-card">
                <div className="mockup-book-cover mockup-book-cover--small" />
                <div className="mockup-list-meta">
                  <strong>E assim que acaba</strong>
                  <div className="mockup-progress">
                    <span />
                  </div>
                </div>
              </div>
              <div className="mockup-list-card">
                <div className="mockup-book-cover mockup-book-cover--small" />
                <div className="mockup-list-meta">
                  <strong>Os sete maridos</strong>
                  <div className="mockup-progress">
                    <span className="mid" />
                  </div>
                </div>
              </div>
            </>
          )}

          {variant === "review" && (
            <>
              <div className="mockup-topline">
                <span>Resenha</span>
                <span>Salvar</span>
              </div>
              <div className="mockup-review-head">
                <div className="mockup-book-cover mockup-book-cover--small" />
                <div className="mockup-list-meta">
                  <strong>E assim que acaba</strong>
                  <span>5.0 estrelas</span>
                </div>
              </div>
              <div className="mockup-paragraph" />
              <div className="mockup-paragraph mockup-paragraph--short" />
            </>
          )}

          {variant === "stats" && (
            <>
              <div className="mockup-topline">
                <span>Estatisticas</span>
              </div>
              <div className="mockup-stat-row">
                <div />
                <div />
                <div />
              </div>
              <div className="mockup-chart">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </>
          )}

          {variant === "current-reading" && (
            <>
              <div className="mockup-book-cover mockup-book-cover--hero" />
              <div className="mockup-progress mockup-progress--wide">
                <span />
              </div>
              <div className="mockup-button" />
            </>
          )}

          {variant === "ratings" && (
            <>
              <div className="mockup-topline">
                <span>Avaliacoes</span>
              </div>
              <div className="mockup-review-head">
                <div className="mockup-book-cover mockup-book-cover--small" />
                <div className="mockup-list-meta">
                  <strong>Verity</strong>
                  <span>5 estrelas</span>
                </div>
              </div>
              <div className="mockup-shelf-row">
                <div />
                <div />
                <div />
              </div>
            </>
          )}

          {variant === "goals" && (
            <>
              <div className="mockup-topline">
                <span>Metas</span>
              </div>
              <div className="mockup-goal-card">
                <strong>18 / 24</strong>
                <span>livros este ano</span>
                <div className="mockup-progress mockup-progress--wide">
                  <span />
                </div>
              </div>
              <div className="mockup-stat-row">
                <div />
                <div />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default PhoneMockup;
