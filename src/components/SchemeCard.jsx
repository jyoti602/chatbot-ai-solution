import {
  Accessibility,
  BookOpen,
  Briefcase,
  GraduationCap,
  HandCoins,
  HeartPulse,
  Home,
  User,
  Users,
  Volume2
} from "lucide-react";

const getByLanguage = (scheme, language, key) => {
  const suffix = language === "hi" ? "hi" : "en";
  return scheme[`${key}_${suffix}`] || scheme[key];
};

const schemeIcons = {
  "pm-awas": Home,
  ayushman: HeartPulse,
  "e-shram": Briefcase,
  "shram-yogi": HandCoins,
  "widow-pension": User,
  "senior-pension": Users,
  "divyang-sahayata": Accessibility,
  "nsp-scholarship": GraduationCap,
  "pm-vidya": BookOpen
};

export default function SchemeCard({ scheme, onExplain, onListen, t, language }) {
  const name = getByLanguage(scheme, language, "name");
  const benefit = getByLanguage(scheme, language, "benefit");
  const eligibility = getByLanguage(scheme, language, "eligibility");
  const SchemeIcon = schemeIcons[scheme.id] || Home;

  return (
    <article className="scheme-card">
      <div className="scheme-title">
        <span className="scheme-icon"><SchemeIcon size={20} strokeWidth={2.25} /></span>
        <h3>{name}</h3>
      </div>
      <p><strong>{t.scheme.benefitLabel}:</strong> {benefit}</p>
      <p><strong>{t.scheme.eligibilityLabel}:</strong> {eligibility}</p>
      <div className="scheme-actions">
        <button
          type="button"
          className="mini-btn"
          onClick={() => onExplain(scheme)}
        >
          {t.scheme.explainBtn}
        </button>
        <button
          type="button"
          className="mini-btn mini-btn-listen"
          onClick={() => onListen(`${name}. ${benefit}`)}
        >
          <Volume2 size={16} /> {t.scheme.listenBtn}
        </button>
      </div>
    </article>
  );
}
