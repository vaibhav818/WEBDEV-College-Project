import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import leaderboardService from "../services/leaderboardService";
import gameService from "../services/gameService";

export default function ClickerGame() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [gameState, setGameState] = useState("idle"); // idle, counting, playing, finished
  const [preGameCount, setPreGameCount] = useState(3);
  
  const clicksRef = useRef(0);
  const timerRef = useRef(null);

  const startGame = useCallback(async () => {
    setGameState("playing");
    try {
      if (id) await gameService.playGame(id);
    } catch (e) {
      console.error(e);
    }
  }, [id]);

  const finishGame = useCallback(async () => {
    setGameState("finished");
    if (timerRef.current) clearInterval(timerRef.current);
    
    try {
      if (id) {
        await leaderboardService.submitScore({ 
          gameId: id, 
          score: clicksRef.current 
        });
      }
    } catch (err) {
      console.error("Failed to submit score", err);
    }
  }, [id]);

  // Pre-game countdown
  useEffect(() => {
    let interval = null;
    if (gameState === "counting") {
      interval = setInterval(() => {
        setPreGameCount(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            startGame();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState, startGame]);

  // Main game timer
  useEffect(() => {
    if (gameState === "playing") {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            finishGame();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, finishGame]);

  const handleClick = () => {
    if (gameState === "idle") {
      setGameState("counting");
    } else if (gameState === "playing") {
      const newScore = clicksRef.current + 1;
      clicksRef.current = newScore;
      setClicks(newScore);
    }
  };

  const resetGame = () => {
    setClicks(0);
    clicksRef.current = 0;
    setTimeLeft(5);
    setPreGameCount(3);
    setGameState("counting");
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const circleVariants = {
    idle: { scale: 1, backgroundColor: "rgba(39, 245, 228, 0.1)" },
    playing: { scale: 1.05, backgroundColor: "rgba(39, 245, 228, 0.2)" },
    pushed: { scale: 0.95, transition: { duration: 0.05 } }
  };

  return (
    <div className="math-game-container">
      {/* Background Decor */}
      <div className="particle-fire-container" style={{ opacity: 0.2 }}>
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 2}s` }} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {gameState === "idle" && (
          <motion.div 
            key="idle"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="math-game-card"
          >
            <h1 className="hero-title" style={{ fontSize: "2.5rem", marginBottom: "20px" }}>Speed Clicker</h1>
            <p className="hero-subtitle">Test your reflexes. How many times can you click in 5 seconds?</p>
            <button 
              className="btn-hero-primary" 
              onClick={() => setGameState("counting")}
              style={{ marginTop: "20px", border: "none", cursor: "pointer" }}
            >
              Start Mission
            </button>
          </motion.div>
        )}

        {gameState === "counting" && (
          <motion.div 
            key="counting"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
          >
            <h2 className="hero-tagline">Ready?</h2>
            <motion.span 
              key={preGameCount}
              initial={{ scale: 2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{ fontSize: "8rem", fontWeight: "900", color: "#27F5E4", fontFamily: "Orbitron" }}
            >
              {preGameCount}
            </motion.span>
          </motion.div>
        )}

        {gameState === "playing" && (
          <motion.div 
            key="playing"
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}
          >
            <div className="math-timer-wrapper">
              <span className="math-timer-text">{timeLeft}s</span>
            </div>
            
            <motion.div
              className="clicks-display"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ marginBottom: "40px" }}
            >
              <span style={{ fontSize: "1.5rem", color: "#888", textTransform: "uppercase", letterSpacing: "2px" }}>Clicks</span>
              <h2 style={{ fontSize: "5rem", margin: "0", color: "#fff", fontFamily: "Orbitron" }}>{clicks}</h2>
            </motion.div>

            <motion.div
              variants={circleVariants}
              animate="playing"
              whileTap="pushed"
              onClick={handleClick}
              style={{
                width: "280px",
                height: "280px",
                borderRadius: "50%",
                border: "4px solid #27F5E4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                userSelect: "none",
                boxShadow: "0 0 40px rgba(39, 245, 228, 0.2)",
                position: "relative",
                overflow: "hidden"
              }}
            >
              <div style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                background: "radial-gradient(circle, rgba(39, 245, 228, 0.2) 0%, transparent 70%)"
              }} />
              <span style={{ fontSize: "1.2rem", fontWeight: "800", color: "#27F5E4", zIndex: 1, fontFamily: "Orbitron" }}>CLICK!</span>
            </motion.div>
          </motion.div>
        )}

        {gameState === "finished" && (
          <motion.div 
            key="finished"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="math-game-card"
          >
            <h2 className="hero-tagline" style={{ color: "#ff4757" }}>Mission Complete</h2>
            <h1 className="hero-title" style={{ fontSize: "4rem", margin: "20px 0" }}>{clicks}</h1>
            <p className="hero-subtitle">Average: {(clicks / 5).toFixed(1)} clicks/sec</p>
            
            <div className="difficulty-btn-group" style={{ marginTop: "40px" }}>
              <button className="btn-hero-primary" onClick={resetGame} style={{ border: "none", cursor: "pointer" }}>Try Again</button>
              <button className="btn-outline" onClick={() => navigate("/dashboard")} style={{ border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer" }}>Dashboard</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
