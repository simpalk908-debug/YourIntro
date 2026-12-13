import { profileData } from "../data/dummyData.js";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <section className="dashboard-hero" id="home">
        <div>
          <p className="eyebrow">Profile dashboard</p>
          <h1>Hi, I’m <span>{profileData.name}.</span></h1>
          <p className="hero-description">
            A learner building a strong foundation in programming and technology,
            one project at a time.
          </p>
        </div>
        <div className="profile-card" aria-label={`${profileData.name} profile summary`}>
          <div className="profile-avatar" aria-hidden="true">{profileData.initials}</div>
          <div>
            <p className="profile-label">{profileData.role}</p>
            <h2>{profileData.name}</h2>
            <p>{profileData.location}</p>
          </div>
          <div className="profile-stats">
            <div>
              <strong>1</strong>
              <span>Core skill</span>
            </div>
            <div>
              <strong>4+</strong>
              <span>Learning goals</span>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section about-section" id="about">
        <div className="section-heading">
          <p className="section-kicker">About me</p>
          <h2>A little about my journey</h2>
        </div>
        <div className="about-grid">
          <div className="about-card">
            <p>I’m {profileData.name} from {profileData.village}.</p>
            <p>{profileData.introduction}</p>
          </div>
          <div className="location-card">
            <span className="location-icon" aria-hidden="true">⌖</span>
            <div>
              <p>Based in</p>
              <strong>{profileData.location}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section skills-section" id="skills">
        <div className="section-heading">
          <p className="section-kicker">My skills</p>
          <h2>Learning, growing, building</h2>
        </div>
        <div className="skills-grid">
          {profileData.skills.map((skill, index) => (
            <article
              className={`skill-card${skill.current ? " current-skill" : ""}`}
              key={skill.name}
            >
              <div className="skill-number">{String(index + 1).padStart(2, "0")}</div>
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>
              <span className="skill-status">{skill.status}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section education-section" id="education">
        <div className="section-heading">
          <p className="section-kicker">Education</p>
          <h2>My learning path</h2>
        </div>
        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-dot" aria-hidden="true" />
            <div>
              <p className="timeline-label">{profileData.education.status}</p>
              <h3>{profileData.education.title}</h3>
              <p>{profileData.education.description}</p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
