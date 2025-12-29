import React, { useContext, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import LeaderboardSection from "../components/LeaderboardSection";
import GamesSection from "../components/GamesSection";

export default function Home() {
  const { auth } = useContext(AuthContext);
  const location = useLocation();

  // Consolidating scroll logic into ScrollToTop component
  useEffect(() => {
    // We let the global ScrollToTop component handle route/hash changes
  }, [location]);

  // Handle instant scroll transition on first scroll
  // Removed manual wheel/touch scroll logic to prevent jumpy behavior on load

  return (
    <>
      <div className="hero-section">
        <div className="hero-content">
          <p className="hero-tagline">Enter the Arena</p>
          <div className="hero-title-container">
            <span className="hero-title-bg">Game</span>
            <h1 className="hero-title">
              Forge Your<br />Rank
            </h1>
          </div>
          <p className="hero-subtitle">
            Compete in high-stakes games, earn points, and dominate the global leaderboard. The arena awaits your command.
          </p>
          
          <div className="cta-group">
            {!auth && (
              <>
                <Link to="/register" className="btn-hero-primary">
                  Start Competing
                </Link>
                <Link to="/login" className="btn-outline">
                  Login
                </Link>
              </>
            )}
            {auth && (
               <Link to="/dashboard" className="btn-hero-primary">
                 Go to Dashboard
               </Link>
            )}
          </div>
        </div>
      </div>
      <LeaderboardSection />
      <GamesSection />
    </>
  );
}
