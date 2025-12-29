import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import leaderboardService from "../services/leaderboardService";
import gameService from "../services/gameService";

export default function RapidMathGame() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Settings
  const [difficulty, setDifficulty] = useState("Easy");
  const [timeLeft, setTimeLeft] = useState(30);
  
  // State
  const [gameStatus, setGameStatus] = useState("waiting"); // waiting, playing, finished
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState({ text: "", answer: 0 });
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState(""); // correct, wrong
  
  const inputRef = useRef(null);

  // Generate a random question based on difficulty
  const generateQuestion = useCallback(() => {
    let num1, num2, op;
    const ops = ["+", "-", "*", "/"]; 
    
    if (difficulty === "Easy") {
      num1 = Math.floor(Math.random() * 10) + 1;
      num2 = Math.floor(Math.random() * 10) + 1;
      op = ops[Math.floor(Math.random() * 2)]; // Plus/Minus for easy
    } else if (difficulty === "Medium") {
      const m1 = Math.floor(Math.random() * 12) + 2;
      const m2 = Math.floor(Math.random() * 12) + 2;
      num1 = m1 * m2; // Guaranteed whole number for division
      num2 = m2;
      op = ops[Math.floor(Math.random() * 4)];
      if (op !== "/") {
        num1 = Math.floor(Math.random() * 40) + 10;
        num2 = Math.floor(Math.random() * 40) + 10;
      }
    } else {
      const m1 = Math.floor(Math.random() * 20) + 5;
      const m2 = Math.floor(Math.random() * 20) + 5;
      num1 = m1 * m2;
      num2 = m2;
      op = ops[Math.floor(Math.random() * 4)];
      if (op !== "/") {
        num1 = Math.floor(Math.random() * 90) + 10;
        num2 = Math.floor(Math.random() * 90) + 10;
      }
    }

    let result;
    if (op === "+") result = num1 + num2;
    else if (op === "-") result = num1 - num2;
    else if (op === "*") result = num1 * num2;
    else result = num1 / num2;

    setQuestion({
      text: `${num1} ${op} ${num2}`,
      answer: result
    });
    setUserAnswer("");
  }, [difficulty]);

  const startGame = async () => {
    setScore(0);
    setTimeLeft(30);
    setGameStatus("playing");
    setFeedback("");
    generateQuestion();
    
    // Focus input
    setTimeout(() => inputRef.current?.focus(), 100);

    // Notify popularity increment
    try {
      if (id) await gameService.playGame(id);
    } catch (e) {
      console.error(e);
    }
  };

  const finishGame = useCallback(async () => {
    setGameStatus("finished");
    try {
      if (id) {
        await leaderboardService.submitScore({ gameId: id, score });
      }
    } catch (err) {
      console.error("Failed to submit score", err);
    }
  }, [id, score]);

  // Timer logic
  useEffect(() => {
    let interval = null;
    if (gameStatus === "playing" && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameStatus === "playing") {
      finishGame();
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [gameStatus, timeLeft, finishGame]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (gameStatus !== "playing") return;

    if (parseInt(userAnswer) === question.answer) {
      setScore(prev => prev + 1);
      setFeedback("correct");
      setTimeout(() => setFeedback(""), 500);
      generateQuestion();
    } else {
      setFeedback("wrong");
      setTimeout(() => setFeedback(""), 500);
      generateQuestion(); // Move to next even if wrong as per rules
    }
  };

  return (
    <div className="math-game-container">
      {/* Moving Background Glows */}
      <div style={{
        position: 'absolute',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(39, 245, 244, 0.05) 0%, transparent 70%)',
        top: '-10%',
        left: '10%'
      }} />
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(39, 245, 244, 0.05) 0%, transparent 70%)',
        bottom: '-10%',
        right: '10%'
      }} />

      <div className={`math-game-card ${feedback === "correct" ? "correct-pulse" : ""}`}>
        {gameStatus === "playing" && (
          <div className="math-timer-wrapper">
            <span className="math-timer-text">{timeLeft}s</span>
          </div>
        )}

        {gameStatus === "waiting" && (
          <div className="start-screen">
            <h1 style={{ fontFamily: 'Orbitron', marginBottom: '20px', letterSpacing: '4px' }}>RAPID MATH</h1>
            <p className="roboto-subtitle" style={{ marginBottom: '40px' }}>Solve as many problems as you can in 30 seconds.</p>
            
            <div className="difficulty-selection">
              <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#27F5E4' }}>Select Intensity</span>
              <div className="difficulty-btn-group">
                {["Easy", "Medium", "Hard"].map(lvl => (
                  <button 
                    key={lvl}
                    className={`difficulty-btn ${difficulty === lvl ? "active" : ""}`}
                    onClick={() => setDifficulty(lvl)}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button 
              className="btn-hero-primary" 
              style={{ marginTop: '50px', width: '100%', padding: '20px' }}
              onClick={startGame}
            >
              IGNITE ENGINE
            </button>
          </div>
        )}

        {gameStatus === "playing" && (
          <div className="gameplay-screen">
            <div className="math-score-badge">SCORE: {score}</div>
            <div className="question-display">
              {question.text}
            </div>
            
            <form onSubmit={handleSubmit} className="math-input-wrapper">
              <input 
                ref={inputRef}
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className={`math-input ${feedback === "wrong" ? "shake" : ""}`}
                autoFocus
              />
              <div style={{ marginTop: '20px', fontSize: '0.8rem', color: '#444', letterSpacing: '1px' }}>
                PRESS ENTER TO SUBMIT
              </div>
            </form>
          </div>
        )}

        {gameStatus === "finished" && (
          <div className="end-screen">
            <h1 style={{ fontFamily: 'Orbitron', color: '#27F5E4', marginBottom: '10px' }}>TIME EXPIRED</h1>
            <div style={{ fontSize: '5rem', fontWeight: '800', marginBottom: '30px' }}>{score}</div>
            <p style={{ color: '#888', marginBottom: '40px' }}>CORRECT SOLUTIONS</p>

            <div style={{ display: 'flex', gap: '20px' }}>
              <button className="btn-hero-primary" style={{ flex: 1 }} onClick={startGame}>TRY AGAIN</button>
              <button 
                className="btn-outline" 
                style={{ flex: 1 }} 
                onClick={() => navigate("/leaderboard")}
              >
                LEADERBOARD
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
