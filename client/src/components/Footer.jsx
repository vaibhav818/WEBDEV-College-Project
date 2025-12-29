import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>X-ARENA</h2>
            <p>The ultimate high-performance gaming platform for the next generation of competitive players.</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4>PLATFORM</h4>
              <Link to="/">Home</Link>
              <Link to="/games">Games</Link>
              <Link to="/leaderboard">Leaderboard</Link>
            </div>
            
            <div className="footer-column">
              <h4>LEGAL</h4>
              <a href="#">Terms of Service</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Security</a>
            </div>

            <div className="footer-column">
              <h4>SOCIAL</h4>
              <a href="#">Twitter / X</a>
              <a href="#">Discord</a>
              <a href="#">GitHub</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="copyright">
            © 2025 X-ARENA. ALL RIGHTS RESERVED.
          </div>
          <div className="system-status">
            <span className="status-dot"></span>
            SYSTEM STATUS: ONLINE
          </div>
        </div>
      </div>
    </footer>
  );
}
