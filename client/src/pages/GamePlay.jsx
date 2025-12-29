import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import gameService from "../services/gameService";
import leaderboardService from "../services/leaderboardService";

export default function GamePlay() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [game, setGame] = useState(null);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const loadGame = async () => {
      try {
        const games = await gameService.getGames(); // ideally fetch by ID but for now filtering
        const found = games.find(g => g._id === id);
        if (found) setGame(found);
      } catch (err) {
        console.error(err);
      }
    };
    loadGame();
  }, [id]);

  const handleStart = async () => {
    setIsPlaying(true);
    // increment popularity
    await gameService.playGame(id);
  };

  const handleFinish = async () => {
    setIsPlaying(false);
    setIsFinished(true);
    // simulate a random score based on difficulty
    const randomScore = Math.floor(Math.random() * 100) + 10;
    setScore(randomScore);
    
    await leaderboardService.submitScore({ gameId: id, score: randomScore });
  };

  if (!game) return <div>Loading...</div>;

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>{game.name}</h1>
      <p>{game.type} - {game.difficulty}</p>

      {!isPlaying && !isFinished && (
        <button onClick={handleStart} style={{ padding: "10px 20px", fontSize: "1.2em", background: "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          Start Game
        </button>
      )}

      {isPlaying && (
        <div style={{ margin: "40px auto", padding: "50px", border: "2px dashed #333", maxWidth: "400px" }}>
          <h3>Game in Progress...</h3>
          <p>Imagine some awesome gameplay here!</p>
          <button onClick={handleFinish} style={{ marginTop: "20px", padding: "10px 20px", background: "#dc3545", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
            Finish & Submit Score
          </button>
        </div>
      )}

      {isFinished && (
        <div style={{ marginTop: "30px" }}>
          <h2>Game Over!</h2>
          <p style={{ fontSize: "2em" }}>Your Score: <strong>{score}</strong></p>
          <button onClick={() => navigate("/leaderboard")} style={{ marginRight: "10px", padding: "10px", cursor: "pointer" }}>
             View Leaderboard
          </button>
          <button onClick={() => { setIsFinished(false); setIsPlaying(false); }} style={{ padding: "10px", cursor: "pointer" }}>
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
