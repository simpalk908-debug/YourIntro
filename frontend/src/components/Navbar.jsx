import { useState } from "react";
import { Link } from "react-router-dom";
import brandMark from "../assets/brand-mark.svg";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

export default function Navbar({ isLoggedIn, onLogin, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="nav-container" aria-label="Main navigation">
      <Link
        className="brand"
        to={isLoggedIn ? "/dashboard" : "/"}
        onClick={closeMenu}
      >
        <img className="brand-mark" src={brandMark} alt="" />
        <span>YourIntro</span>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <div
        className={`nav-menu${menuOpen ? " nav-menu-open" : ""}`}
        id="primary-navigation"
      >
        {isLoggedIn && (
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        {isLoggedIn ? (
          <button
            className="login-button"
            type="button"
            onClick={() => {
              onLogout();
              closeMenu();
            }}
          >
            Logout
          </button>
        ) : (
          <button
            className="login-button"
            type="button"
            onClick={() => {
              onLogin();
              closeMenu();
            }}
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}
