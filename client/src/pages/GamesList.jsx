import React, { useEffect, useState } from "react";
import gameService from "../services/gameService";
import GameCard from "../components/GameCard";
import { Link } from "react-router-dom";

export default function GamesList() {
  const [games, setGames] = useState([]);
  const [filters, setFilters] = useState({ type: "", difficulty: "" });

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const data = await gameService.getGames(filters);
        setGames(data);
      } catch (err) {
        console.error("Failed to fetch games", err);
      }
    };
    fetchGames();
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <div className="games-header">
        <h2 className="games-title">Available <span>Games</span></h2>
        <div className="games-filters">
          <Link to="/games/new" className="user-pill user-pill-primary" style={{ textDecoration: 'none' }}>
            + Add Game
          </Link>
          <select 
            name="difficulty" 
            onChange={handleFilterChange} 
            value={filters.difficulty} 
            className="game-select-premium"
          >
            <option value="">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <select 
            name="type" 
            onChange={handleFilterChange} 
            value={filters.type} 
            className="game-select-premium"
          >
             <option value="">All Types</option>
             <option value="Arcade">Arcade</option>
             <option value="Puzzle">Puzzle</option>
          </select>
        </div>
      </div>
      
      <div className="games-grid">
        {games.length > 0 ? (
          games.map((game) => <GameCard key={game._id} game={game} />)
        ) : (
          <p style={{ textAlign: 'center', color: '#666', gridColumn: '1/-1', padding: '100px' }}>
            No games found. Check back later!
          </p>
        )}
      </div>
    </div>
  );
}
