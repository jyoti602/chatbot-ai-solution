import { useState } from "react";
import { Volume2 } from "lucide-react";
import MarkdownText from "./MarkdownText";
import SchemeCard from "./SchemeCard";

export default function FillMode({
  onSubmitProfile,
  schemeResults,
  summary,
  isThinking,
  onListenText,
  onExplainScheme,
  t,
  language
}) {
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    income: "200000",
    categories: []
  });

  const toggleCategory = (value) => {
    setFormData((prev) => {
      const exists = prev.categories.includes(value);
      return {
        ...prev,
        categories: exists
          ? prev.categories.filter((c) => c !== value)
          : [...prev.categories, value]
      };
    });
  };

  const submitForm = (event) => {
    event.preventDefault();
    onSubmitProfile({
      age: Number(formData.age || 0),
      income: Number(formData.income || 0),
      gender: formData.gender,
      statuses: formData.categories
    });
  };

  return (
    <section className="mode-wrap">
      <form className="card form-card" onSubmit={submitForm}>
        <h2>{t.fillMode.title}</h2>

        <label>
          {t.fillMode.age}
          <input
            type="number"
            min="0"
            value={formData.age}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, age: event.target.value }))
            }
            placeholder={t.fillMode.agePlaceholder}
            required
          />
        </label>

        <div className="field-group">
          <span>{t.fillMode.gender}</span>
          <div className="toggle-row">
            {t.fillMode.genderOptions.map((gender) => (
              <button
                key={gender}
                type="button"
                className={`toggle-btn ${formData.gender === gender ? "active" : ""}`}
                onClick={() => setFormData((prev) => ({ ...prev, gender }))}
              >
                {gender}
              </button>
            ))}
          </div>
        </div>

        <label>
          {t.fillMode.income}
          <select
            value={formData.income}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, income: event.target.value }))
            }
          >
            {t.fillMode.incomeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <div className="field-group">
          <span>{t.fillMode.category}</span>
          <div className="category-grid">
            {t.fillMode.categoryOptions.map((item) => (
              <button
                key={item.value}
                type="button"
                className={`toggle-btn ${formData.categories.includes(item.value) ? "active" : ""}`}
                onClick={() => toggleCategory(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <button type="submit" className="check-btn">
          {isThinking ? t.fillMode.checkingBtn : t.fillMode.checkBtn}
        </button>
      </form>

      {isThinking && (
        <section className="card summary-card">
          <h2>{t.fillMode.aiTitle}</h2>
          <p>{t.fillMode.thinking}</p>
          <div className="thinking-dots thinking-dots-fill">
            <span />
            <span />
            <span />
          </div>
        </section>
      )}

      {summary && (
        <section className="card summary-card">
          <h2>{t.fillMode.aiTitle}</h2>
          <MarkdownText text={summary} />
          <button
            type="button"
            className="mini-btn mini-btn-listen"
            onClick={() => onListenText(summary)}
          >
            <Volume2 size={16} /> {t.common.listenBtn}
          </button>
        </section>
      )}

      {schemeResults.length > 0 && (
        <section className="card scheme-wrap">
          <h2>{t.fillMode.cardsTitle}</h2>
          {schemeResults.map((scheme) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              onExplain={onExplainScheme}
              onListen={onListenText}
              t={t}
              language={language}
            />
          ))}
        </section>
      )}
    </section>
  );
}
