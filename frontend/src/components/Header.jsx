import Navbar from "./Navbar.jsx";

export default function Header({ isLoggedIn, onLogin, onLogout }) {
  return (
    <header className="navbar">
      <Navbar
        isLoggedIn={isLoggedIn}
        onLogin={onLogin}
        onLogout={onLogout}
      />
    </header>
  );
}
