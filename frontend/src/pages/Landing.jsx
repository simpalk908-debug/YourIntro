export default function Landing({ onLogin }) {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">Welcome to YourIntro</p>
        <h1>Create a profile that <span>feels like you.</span></h1>
        <p className="hero-description">
          Showcase your story, skills, education, and ambitions.
          Login to view Simpal Kumari’s profile.
        </p>
        <div className="hero-actions">
          <button className="hero-button" type="button" onClick={onLogin}>
            Login to view profile
          </button>
        </div>
      </div>

      <div className="profile-card public-profile-card" aria-label="YourIntro preview">
        <div className="profile-avatar" aria-hidden="true">YI</div>
        <p className="profile-label">Your introduction</p>
        <h2>One profile. Many possibilities.</h2>
        <p>Login to access the complete profile data.</p>
      </div>
    </section>
  );
}
