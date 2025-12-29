import React, { useEffect, useState } from "react";
import leaderboardService from "../services/leaderboardService";
import gameService from "../services/gameService";

export default function Leaderboard() {
  const [scores, setScores] = useState([]);
  const [games, setGames] = useState([]);
  const [selectedGame, setSelectedGame] = useState("");

  useEffect(() => {
    const fetchDropdowns = async () => {
      const g = await gameService.getGames();
      setGames(g);
      if (g.length > 0) setSelectedGame(g[0]._id);
    };
    fetchDropdowns();
  }, []);

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const data = await leaderboardService.getLeaderboard({ gameId: selectedGame });
        setScores(data);
      } catch (err) {
        console.error(err);
      }
    };
    if (selectedGame) fetchScores();
  }, [selectedGame]);

  return (
    <div className="container" style={{ marginTop: "40px" }}>
      <div className="leaderboard-header">
        <h2 className="leaderboard-title">🏆 Leaderboard</h2>
        <p className="leaderboard-subtitle">Top players ranked by performance</p>
      </div>

      <div className="leaderboard-filter-container">
        <select 
          className="leaderboard-select"
          value={selectedGame} 
          onChange={(e) => setSelectedGame(e.target.value)}
        >
          {games.map(g => (
            <option key={g._id} value={g._id}>{g.name}</option>
          ))}
        </select>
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
          <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
            No scores found for this game yet. Be the first!
          </div>
        )}
      </div>
    </div>
  );
}
