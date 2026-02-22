export default function LanguageScreen({ onSelectLanguage, t }) {
  return (
    <section className="card language-card">
      <h2>{t.languageTitle}</h2>
      <p>{t.languageSubtitle}</p>
      <div className="language-actions">
        <button
          type="button"
          className="primary-action"
          onClick={() => onSelectLanguage("hi")}
        >
          {t.hindi}
        </button>
        <button
          type="button"
          className="secondary-action"
          onClick={() => onSelectLanguage("en")}
        >
          {t.english}
        </button>
      </div>
    </section>
  );
}
