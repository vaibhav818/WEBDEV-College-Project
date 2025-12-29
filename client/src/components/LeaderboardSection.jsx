import React, { useEffect, useState, useRef } from "react";
import leaderboardService from "../services/leaderboardService";
import gameService from "../services/gameService";
import Skeleton from "./Skeleton";

export default function LeaderboardSection() {
  const [scores, setScores] = useState([]);
  const [games, setGames] = useState([]);
  const [selectedGame, setSelectedGame] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const g = await gameService.getGames();
        setGames(g);
        // Default to first game only if none selected
        if (g.length > 0 && !selectedGame) {
          setSelectedGame(g[0]._id);
        }
      } catch (err) {
        console.error("Error fetching initial leaderboard data:", err);
      }
    };
    fetchInitialData();
  }, [selectedGame]);

  useEffect(() => {
    const fetchScores = async () => {
      setScores([]); // Clear scores to trigger skeleton
      try {
        const data = await leaderboardService.getLeaderboard({ gameId: selectedGame });
        setScores(data);
      } catch (err) {
        console.error("Error fetching scores:", err);
      }
    };
    if (selectedGame) fetchScores();
  }, [selectedGame]);

  return (
    <section 
      id="leaderboard" 
      ref={sectionRef}
      className={`leaderboard-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="leaderboard-header">
          <h2 className="leaderboard-title">🏆 Leaderboard</h2>
          <p className="leaderboard-subtitle">Top players ranked by performance</p>
        </div>

        <div className="leaderboard-filter-container">
          {games.length > 0 ? games.map(g => (
            <button 
              key={g._id}
              className={`leaderboard-btn ${selectedGame === g._id ? 'active' : ''}`}
              onClick={() => setSelectedGame(g._id)}
            >
              {g.name}
            </button>
          )) : (
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} width="120px" height="40px" borderRadius="40px" />
            ))
          )}
        </div>

        <div className="leaderboard-list">
          {/* Header Row */}
          <div className="leaderboard-header-row">
            <div>Rank</div>
            <div>Player</div>
            <div className="header-stat">Date</div>
            <div style={{ textAlign: "right" }}>Score</div>
          </div>

          {/* Rows */}
          {scores.length > 0 ? scores.map((entry, index) => {
            const rankClass = index === 0 ? "rank-1" : index === 1 ? "rank-2" : index === 2 ? "rank-3" : "";
            
            return (
              <div key={entry._id} className={`leaderboard-row ${rankClass}`}>
                <div className="row-rank">
                  {index + 1 < 10 ? `0${index + 1}` : index + 1}
                </div>
                
                <div className="row-player">
                  <div className="player-avatar">
                    {entry.user?.username?.charAt(0).toUpperCase() || "U"}
                  </div>
                  {entry.user?.username || "Unknown Player"}
                </div>

                <div className="row-stats">
                  <div className="stat-item">
                    <span className="stat-label">Played On</span>
                    {new Date(entry.date).toLocaleDateString()}
                  </div>
                </div>

                <div className="row-points">
                  {entry.score.toLocaleString()}
                </div>
              </div>
            );
          }) : (
            // Skeleton state for 5 rows
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="leaderboard-row" style={{ opacity: 1, animation: 'none' }}>
                <div className="row-rank"><Skeleton width="20px" height="20px" /></div>
                <div className="row-player">
                  <Skeleton width="32px" height="32px" borderRadius="50%" style={{ marginRight: '15px' }} />
                  <Skeleton width="120px" height="20px" />
                </div>
                <div className="row-stats"><Skeleton width="100px" height="15px" /></div>
                <div className="row-points" style={{ textAlign: "right" }}><Skeleton width="60px" height="24px" /></div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
