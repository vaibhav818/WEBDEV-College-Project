import React from "react";
import { Link } from "react-router-dom";

import TiltCard from "./animations/TiltCard";

export default function GameCard({ game }) {
  const gameUrl = game.customRoute ? `${game.customRoute}/${game._id}` : `/games/${game._id}`;

  const getGradient = (type) => {
    switch (type?.toLowerCase()) {
      case 'arcade': return 'linear-gradient(180deg, #5AB190 0%, #3D8B6F 100%)';
      case 'puzzle': return 'linear-gradient(180deg, #A855F7 0%, #7E22CE 100%)';
      case 'brain': return 'linear-gradient(180deg, #F97316 0%, #C2410C 100%)';
      case 'word': return 'linear-gradient(180deg, #3B82F6 0%, #1D4ED8 100%)';
      case 'reflex': return 'linear-gradient(180deg, #22C55E 0%, #15803D 100%)';
      case 'skill': return 'linear-gradient(180deg, #EAB308 0%, #A16207 100%)';
      default: return 'linear-gradient(180deg, #64748B 0%, #334155 100%)';
    }
  };

  return (
    <TiltCard>
      <div className="game-card-premium disable-css-hover">
      <Link to={gameUrl} className="btn-game-play-overlay" aria-label={`Play ${game.name}`} />
      
      <div className="game-card-img-wrapper" style={{ background: getGradient(game.type) }}>
        <div className="game-card-tag">{game.type}</div>
        {game.image && <img src={game.image} alt={game.name} className="game-card-img" style={{ opacity: 0.1, mixBlendMode: 'overlay' }} />}
      </div>
      
      <div className="game-card-info">
        <h3>{game.name}</h3>
        <p className="game-card-desc">
          {game.description || `Challenge yourself in this intense ${game.type.toLowerCase()} arena.`}
        </p>
        
        <div className="game-card-footer">
          <div className="game-card-stats">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.6 }}>
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            {(game.popularity * 0.1).toFixed(1)}K playing
          </div>
          <div className="game-card-play-btn">
            Play 
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </div>
        </div>
      </div>
    </div>
    </TiltCard>
  );
}
