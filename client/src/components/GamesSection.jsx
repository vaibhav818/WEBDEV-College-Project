import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import gameService from "../services/gameService";
import GameCard from "./GameCard";
import Skeleton from "./Skeleton";

export default function GamesSection() {
  const [games, setGames] = useState([]);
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
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const data = await gameService.getGames();
        setGames(data.slice(0, 3)); // Only show top 3 on home
      } catch (err) {
        console.error("Failed to fetch games", err);
      }
    };
    fetchGames();
  }, []);

  return (
    <section 
      id="games"
      ref={sectionRef} 
      className={`games-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="games-header" style={{ justifyContent: 'center', textAlign: 'center', flexDirection: 'column', gap: '8px' }}>
          <h2 className="games-title">Featured <span>Games</span></h2>
          <p className="roboto-subtitle" style={{ fontSize: '1rem', opacity: 0.6 }}>Choose your battlefield and start competing</p>
        </div>

        <div className="games-grid">
          {games.length > 0 ? games.map((game) => (
            <GameCard key={game._id} game={game} />
          )) : (
            // Skeleton Loaders
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="game-card-premium" style={{ height: '380px' }}>
                <Skeleton height="160px" borderRadius="0" />
                <div style={{ padding: '24px' }}>
                  <Skeleton width="60%" height="24px" />
                  <Skeleton width="90%" height="16px" style={{ marginTop: '12px' }} />
                  <Skeleton width="100%" height="16px" style={{ marginTop: '8px' }} />
                  <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-between' }}>
                    <Skeleton width="100px" height="20px" />
                    <Skeleton width="60px" height="20px" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <Link to="/games" className="btn-outline" style={{ padding: '15px 40px' }}>
            VIEW ALL GAMES
          </Link>
        </div>
      </div>
    </section>
  );
}
