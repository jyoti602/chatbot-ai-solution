export default function AboutScreen({ t, builderName }) {
  const profile = t.about.profile;
  // Do not render initials; use a neutral avatar circle instead

  return (
    <section className="card about-card">
      <div className="about-grid">
        <aside className="about-left">
          <div className="profile-card">
            <div className="profile-avatar" aria-hidden />
            <h3 className="profile-name">{profile.name}</h3>
            <p className="profile-role">{t.about.role || t.about.profileTitle}</p>
            <p className="profile-location">{profile.location}</p>
            <div className="profile-meta">
              <div><strong>{profile.ageLabel}:</strong> {profile.age}</div>
              <div><strong>{profile.educationLabel}:</strong> {profile.education}</div>
            </div>
          </div>
        </aside>

        <div className="about-right">
          <h2>{t.about.title}</h2>
          <p className="about-intro">{t.about.description}</p>
          <p><strong>{t.about.builtByLabel}:</strong> <span className="builder-name">{builderName}</span></p>
          <p className="about-note">{t.about.note}</p>

          <div className="about-certificate card panel">
            <h3>{t.about.profileTitle}</h3>
            <ul className="profile-list">
              <li><strong>{profile.schoolLabel}:</strong> {profile.school}</li>
              <li><strong>{profile.fatherLabel}:</strong> {profile.father}</li>
              <li><strong>{profile.motherLabel}:</strong> {profile.mother}</li>
              <li><strong>{profile.interestsLabel}:</strong> {profile.interests}</li>
              <li><strong>{profile.hobbiesLabel}:</strong> {profile.hobbies}</li>
              <li><strong>{profile.journeyLabel}:</strong> {profile.journey}</li>
              <li><strong>{profile.projectTitle}:</strong> {profile.project}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
