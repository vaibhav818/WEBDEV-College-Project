// client/src/App.js
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import GamesList from "./pages/GamesList";
import LeaderboardSection from "./components/LeaderboardSection";
import AddGame from "./pages/AddGame";
import ClickerGame from "./pages/ClickerGame";
import RapidMathGame from "./pages/RapidMathGame";
import MemoryFlipGame from "./pages/MemoryFlipGame";
import Home from "./pages/Home";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Footer from "./components/Footer";
import { ToastProvider } from "./context/ToastContext";
import ScrollToTop from "./components/ScrollToTop";

// Extracting Navigation to use AuthContext
import { useContext, useState, useRef, useEffect, useMemo } from "react";
import { AuthContext } from "./context/AuthContext";
import { AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import PageTransition from "./components/animations/PageTransition";

function ParticleFire() {
  const particles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 80 + 10}%`,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 3,
      duration: Math.random() * 2 + 3,
    }));
  }, []);

  return (
    <div className="particle-fire-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

function Navigation() {
  const { auth, logout } = useContext(AuthContext);
  const navRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const handleMouseMove = (e) => {
      if (!isHovering) return;
      const rect = nav.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      nav.style.setProperty("--mouse-x", `${x}px`);
      nav.style.setProperty("--mouse-y", `${y}px`);
    };

    nav.addEventListener("mousemove", handleMouseMove);
    return () => nav.removeEventListener("mousemove", handleMouseMove);
  }, [isHovering]);

  return (
    <div className="navbar-container">
      <ParticleFire />
      <nav 
        className={`navbar ${isHovering ? "tracking-shadow" : "constant-shadow"}`}
        ref={navRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="brand-wrapper">
          <div className="brand-logo-container">
            <img src="/logo.png" alt="X-Arena Logo" className="brand-logo-img" />
          </div>
          <div className="brand-text-wrapper">
            <span className="brand-text">X-Arena</span>
          </div>
        </div>
        
        <div className="nav-links-container">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/#leaderboard" className="nav-link">Leaderboard</Link>
          <Link to="/#games" className="nav-link">Games</Link>
          {auth && <Link to="/dashboard" className="nav-link">Dashboard</Link>}
        </div>
      </nav>

      <div className="auth-pill-navbar">
        {auth ? (
          <button onClick={logout} className="user-pill user-pill-secondary">
            Logout
          </button>
        ) : (
          <div className="auth-buttons-gap">
            <Link to="/login" className="user-pill user-pill-secondary">Login</Link>
            <Link to="/register" className="user-pill user-pill-primary">Register</Link>
          </div>
        )}
      </div>
    </div>
  );
}

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
        <Route path="/forgot-password" element={<PageTransition><ForgotPassword /></PageTransition>} />
        <Route path="/reset-password/:token" element={<PageTransition><ResetPassword /></PageTransition>} />
        
        {/* Public/Hybrid Routes */}
        <Route path="/games" element={<PageTransition><GamesList /></PageTransition>} />
        <Route path="/leaderboard" element={<PageTransition><LeaderboardSection /></PageTransition>} />
        <Route path="/play/clicker/:id" element={<PageTransition><ClickerGame /></PageTransition>} />
        <Route path="/play/math/:id" element={<PageTransition><RapidMathGame /></PageTransition>} />
        <Route path="/play/memory/:id" element={<PageTransition><MemoryFlipGame /></PageTransition>} />

        {/* Private Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <PageTransition><Dashboard /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/games/new"
          element={
            <ProtectedRoute>
              <PageTransition><AddGame /></PageTransition>
            </ProtectedRoute>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navigation />
            <div style={{ flex: 1 }}>
              <AnimatedRoutes />
            </div>
            <Footer />
          </div>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
