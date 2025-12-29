import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const StatCounter = ({ value, duration = 1000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value);
    if (start === end) return;

    let totalMilisecondsSecs = duration;
    let incrementTime = (totalMilisecondsSecs / end) * 5;

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count.toLocaleString()}</span>;
};

export default function Dashboard() {
  const { auth } = useContext(AuthContext);
  
  return (
    <div className="container" style={{ marginTop: "40px" }}>
      <div className="hud-card">
        <div className="hud-header">
          <div className="hud-status-indicator"></div>
          <h2>WELCOME COMMANDER, <span className="neon-text">{auth?.user?.username}</span></h2>
        </div>
        
        <p className="roboto-subtitle" style={{ marginBottom: '40px', fontSize: '0.9rem' }}>
          Operator status: <span style={{ color: '#27F5E4' }}>ONLINE</span> | Secure Channel Established
        </p>
        
        <div className="hud-stats-grid">
          <div className="hud-stat-box">
            <div className="stat-label">TOTAL EXPERIENCE POINTS</div>
            <div className="stat-value">
              <StatCounter value={auth?.user?.points ?? 0} />
            </div>
            <div className="stat-progress-bar">
              <div className="progress-fill" style={{ width: '75%' }}></div>
            </div>
          </div>

          <div className="hud-stat-box">
            <div className="stat-label">GLOBAL ARENA RANK</div>
            <div className="stat-value">#<StatCounter value={24} duration={500} /></div>
            <div className="stat-footer-text">TOP 5% OF OPERATORS</div>
          </div>
        </div>
        
        <div className="hud-actions">
           <Link to="/games" className="hud-btn hud-btn-primary">
             <span className="btn-glitch-effect">ENTER BATTLEFIELD</span>
           </Link>
           <Link to="/leaderboard" className="hud-btn hud-btn-outline">
             <span className="btn-glitch-effect">VIEW RANKINGS</span>
           </Link>
        </div>
      </div>

      <div className="hud-card" style={{ marginTop: '30px', padding: '30px' }}>
        <h3 className="hud-sub-title">SYSTEM ADVISORY</h3>
        <p style={{ color: '#888', fontFamily: 'Roboto', fontSize: '0.9rem', lineHeight: '1.6' }}>
          New combat modules have been initialized. **Rapid Math** and **Memory Flip** are now available for score processing. 
          Performance multipliers are active for the next 24 hours.
        </p>
      </div>
    </div>
  );
}
