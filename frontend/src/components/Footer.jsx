import { Link } from "react-router-dom";
import brandMark from "../assets/brand-mark.svg";

export default function Footer({ isLoggedIn, onLogin }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link
            className="brand footer-brand-link"
            to={isLoggedIn ? "/dashboard" : "/"}
          >
            <img className="brand-mark" src={brandMark} alt="" />
            <span>YourIntro</span>
          </Link>
          <p>A simple space to introduce yourself and share what you’re learning.</p>
        </div>
        {isLoggedIn && (
          <div className="footer-links">
            <h2>Explore</h2>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
          </div>
        )}
        <div className="footer-links">
          <h2>Connect</h2>
          <a href="mailto:hello@yourintro.com">Email</a>
          {!isLoggedIn && (
            <button type="button" onClick={onLogin}>Login</button>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} YourIntro. Built with curiosity.</p>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
