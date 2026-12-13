
import { useState } from "react";
import { Navigate, Outlet, Route, Routes, useNavigate } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";

function AppLayout({ isLoggedIn, onLogin, onLogout }) {
  return (
    <>
      <Header
        isLoggedIn={isLoggedIn}
        onLogin={onLogin}
        onLogout={onLogout}
      />
      <main>
        <Outlet />
      </main>
      <Footer isLoggedIn={isLoggedIn} onLogin={onLogin} />
    </>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const showLogin = () => navigate("/login");
  const login = () => {
    setIsLoggedIn(true);
    navigate("/dashboard", { replace: true });
  };
  const logout = () => {
    setIsLoggedIn(false);
    navigate("/", { replace: true });
  };

  return (
    <Routes>
      <Route
        element={
          <AppLayout
            isLoggedIn={isLoggedIn}
            onLogin={showLogin}
            onLogout={logout}
          />
        }
        path="/"
      >
        <Route
          element={
            isLoggedIn
              ? <Navigate replace to="/dashboard" />
              : <Landing onLogin={showLogin} />
          }
          index
        />
        <Route
          element={
            isLoggedIn ? <Dashboard /> : <Navigate replace to="/login" />
          }
          path="dashboard"
        />
      </Route>
      <Route
        element={
          isLoggedIn
            ? <Navigate replace to="/dashboard" />
            : <Login onCancel={() => navigate("/")} onLogin={login} />
        }
        path="/login"
      />
      <Route element={<Navigate replace to="/" />} path="*" />
    </Routes>
  );
}
