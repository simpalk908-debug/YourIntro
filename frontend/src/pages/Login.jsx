import { useState } from "react";
import { Link } from "react-router-dom";
import brandMark from "../assets/brand-mark.svg";
import { demoCredentials } from "../data/dummyData.js";

export default function Login({ onCancel, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      email === demoCredentials.email &&
      password === demoCredentials.password
    ) {
      setError("");
      onLogin();
      return;
    }

    setError("Invalid email or password.");
  };

  return (
    <main className="login-page">
      <section className="login-showcase">
        <Link className="brand login-brand" to="/" onClick={onCancel}>
          <img className="brand-mark" src={brandMark} alt="" />
          <span>YourIntro</span>
        </Link>
        <div className="login-showcase-copy">
          <p className="login-overline">YOUR STORY, IN ONE PLACE</p>
          <h1>Welcome back to your <span>next chapter.</span></h1>
          <p>
            Sign in to explore Simpal’s profile, learning journey, and goals.
          </p>
        </div>
        <div className="showcase-note">
          <span aria-hidden="true">✦</span>
          <p>Every great journey starts with a first step.</p>
        </div>
      </section>

      <section className="login-form-side">
        <button className="login-back" type="button" onClick={onCancel}>
          <span aria-hidden="true">←</span> Back to home
        </button>
        <form className="login-panel" onSubmit={handleSubmit}>
          <p className="section-kicker">Welcome back</p>
          <h2 id="login-title">Sign in to YourIntro</h2>
          <p className="login-intro">Enter the demo account details to continue.</p>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={demoCredentials.email}
            required
          />
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            required
          />
          {error && <p className="login-error" role="alert">{error}</p>}
          <button className="login-submit" type="submit">
            Sign in <span aria-hidden="true">→</span>
          </button>
          <div className="demo-credentials">
            <strong>Demo account</strong>
            <span>Email: {demoCredentials.email}</span>
            <span>Password: {demoCredentials.password}</span>
          </div>
        </form>
        <p className="login-footnote">Demo login only · No account data is stored</p>
      </section>
    </main>
  );
}
