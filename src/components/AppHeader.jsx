import logoSrc from "./logo/image.png";

export default function AppHeader({ t }) {
  return (
    <header className="app-header">
      <img src={logoSrc} className="app-logo" alt="Yojana Mitra logo" />
      <h1>{t.appName}</h1>
      <p>{t.tagline}</p>
    </header>
  );
}
