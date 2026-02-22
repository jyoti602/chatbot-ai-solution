import { FileText, Mic } from "lucide-react";

export default function HomeScreen({ onSpeakMode, onFillMode, t }) {
  return (
    <section className="card home-card">
      <div className="home-actions">
        <button
          type="button"
          className="primary-action"
          onClick={onSpeakMode}
        >
          <span className="action-icon"><Mic size={24} /></span>
          <span>{t.home.speakBtn}</span>
        </button>

        <button
          type="button"
          className="secondary-action"
          onClick={onFillMode}
        >
          <span className="action-icon"><FileText size={24} /></span>
          <span>{t.home.fillBtn}</span>
        </button>
      </div>
    </section>
  );
}
