import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import leaderboardService from "../services/leaderboardService";
import gameService from "../services/gameService";

const EMOJIS = ["🚀", "🕹️", "⚡", "🎮", "👾", "🏆", "💎", "🔥", "🌈", "⭐", "🧩", "👽", "🦄", "🍀", "🍎", "🐱", "🚗", "🏀"];

export default function MemoryFlipGame() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Settings
  const [difficulty, setDifficulty] = useState("Easy"); // Easy: 4x4, Medium: 5x4, Hard: 6x6
  const [cards, setCards] = useState([]);
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedIndices, setMatchedIndices] = useState([]);
  const [mismatchIndices, setMismatchIndices] = useState([]);
  
  // Stats
  const [status, setStatus] = useState("waiting"); // waiting, preview, playing, finished
  const [attempts, setAttempts] = useState(0);
  const [timer, setTimer] = useState(0);
  const [score, setScore] = useState(0);

  const timerRef = useRef(null);

  const initGame = useCallback(() => {
    let pairCount = 8; // Default Easy 4x4
    if (difficulty === "Medium") pairCount = 10; // 5x4
    if (difficulty === "Hard") pairCount = 18; // 6x6

    const selectedEmojis = EMOJIS.slice(0, pairCount);
    const gameCards = [...selectedEmojis, ...selectedEmojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, flipped: true })); // Start visible for preview

    setCards(gameCards);
    setFlippedIndices(gameCards.map((_, i) => i));
    setMatchedIndices([]);
    setAttempts(0);
    setTimer(0);
    setStatus("preview");

    // Preview for 2 seconds
    setTimeout(() => {
      setFlippedIndices([]);
      setStatus("playing");
      startTimer();
    }, 2000);
  }, [difficulty]);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => clearInterval(timerRef.current);

  const handleCardClick = (index) => {
    if (status !== "playing" || flippedIndices.length === 2 || matchedIndices.includes(index) || flippedIndices.includes(index)) {
      return;
    }

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setAttempts(prev => prev + 1);
      const [firstIndex, secondIndex] = newFlipped;

      if (cards[firstIndex].emoji === cards[secondIndex].emoji) {
        // Match
        const newMatched = [...matchedIndices, firstIndex, secondIndex];
        setMatchedIndices(newMatched);
        setFlippedIndices([]);

        if (newMatched.length === cards.length) {
          finishGame(newMatched.length / 2, attempts + 1);
        }
      } else {
        // Mismatch
        setMismatchIndices([firstIndex, secondIndex]);
        setTimeout(() => {
          setFlippedIndices([]);
          setMismatchIndices([]);
        }, 1000);
      }
    }
  };

  const finishGame = async (pairs, totalAttempts) => {
    stopTimer();
    setStatus("finished");

    // Scoring: Base 5000 - (attempts * 100) - (time * 10)
    // Bonus for higher difficulty
    const difficultyMultiplier = difficulty === "Easy" ? 1 : difficulty === "Medium" ? 1.5 : 2;
    const finalScore = Math.max(0, Math.floor((5000 - (totalAttempts * 100) - (timer * 10)) * difficultyMultiplier));
    setScore(finalScore);

    try {
      if (id) {
        await leaderboardService.submitScore({ gameId: id, score: finalScore });
      }
    } catch (err) {
      console.error("Score submission failed", err);
    }
  };

  const startGame = async () => {
    initGame();
    try {
      if (id) await gameService.playGame(id);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    return () => stopTimer();
  }, []);

  return (
    <div className="memory-game-container">
      <div className="math-game-card"> {/* Reuse card style for consistency */}
        {status === "waiting" && (
          <div className="start-screen">
            <h1 style={{ fontFamily: 'Orbitron', marginBottom: '20px', letterSpacing: '4px' }}>MEMORY FLIP</h1>
            <p className="roboto-subtitle" style={{ marginBottom: '40px' }}>Find all matching pairs. Speed and precision matter.</p>
            
            <div className="difficulty-selection">
              <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#27F5E4' }}>Select Board Size</span>
              <div className="difficulty-btn-group">
                {["Easy", "Medium", "Hard"].map(lvl => (
                  <button 
                    key={lvl}
                    className={`difficulty-btn ${difficulty === lvl ? "active" : ""}`}
                    onClick={() => setDifficulty(lvl)}
                  >
                    {lvl === "Easy" ? "4x4" : lvl === "Medium" ? "5x4" : "6x6"}
                  </button>
                ))}
              </div>
            </div>

            <button 
              className="btn-hero-primary" 
              style={{ marginTop: '50px', width: '100%', padding: '20px' }}
              onClick={startGame}
            >
              INITIALIZE SCAN
            </button>
          </div>
        )}

        {(status === "playing" || status === "preview" || status === "finished") && (
          <div className="gameplay-screen">
            <div className="memory-stats-bar">
              <div className="memory-stat-item">
                <span className="memory-stat-value">{timer}s</span>
                <span className="memory-stat-label">Time</span>
              </div>
              <div className="memory-stat-item">
                <span className="memory-stat-value">{attempts}</span>
                <span className="memory-stat-label">Attempts</span>
              </div>
              <div className="memory-stat-item">
                <span className="memory-stat-value">{matchedIndices.length / 2} / {cards.length / 2}</span>
                <span className="memory-stat-label">Pairs</span>
              </div>
            </div>

            <div className={`memory-grid grid-${difficulty === "Easy" ? "4x4" : difficulty === "Medium" ? "5x4" : "6x6"}`}>
              {cards.map((card, index) => {
                const isFlipped = flippedIndices.includes(index) || matchedIndices.includes(index) || status === "preview";
                const isMatched = matchedIndices.includes(index);
                const isMismatch = mismatchIndices.includes(index);

                return (
                  <div 
                    key={index} 
                    className={`memory-card ${isFlipped ? "flipped" : ""} ${isMatched ? "matched" : ""} ${isMismatch ? "mismatch" : ""}`}
                    onClick={() => handleCardClick(index)}
                  >
                    <div className="memory-card-face memory-card-back"></div>
                    <div className="memory-card-face memory-card-front">
                      {card.emoji}
                    </div>
                  </div>
                );
              })}
            </div>

            {status === "finished" && (
              <div className="end-screen" style={{ marginTop: '40px', borderTop: '1px solid #222', paddingTop: '30px' }}>
                <h1 style={{ fontFamily: 'Orbitron', color: '#27F5E4', marginBottom: '10px' }}>SCAN COMPLETE</h1>
                <div style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '10px' }}>{score}</div>
                <p style={{ color: '#888', marginBottom: '40px' }}>FINAL COMPETITIVE SCORE</p>

                <div style={{ display: 'flex', gap: '20px' }}>
                  <button className="btn-hero-primary" style={{ flex: 1 }} onClick={startGame}>RESTART</button>
                  <button className="btn-outline" style={{ flex: 1 }} onClick={() => navigate("/leaderboard")}>LEADERBOARD</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
