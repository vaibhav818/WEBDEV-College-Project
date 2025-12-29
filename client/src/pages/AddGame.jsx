import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import gameService from "../services/gameService";

export default function AddGame() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    type: "Arcade",
    difficulty: "Medium",
    image: "",
    customRoute: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await gameService.createGame(form);
      navigate("/games");
    } catch (err) {
      setError("Failed to create game. " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="container" style={{ marginTop: "40px", maxWidth: "600px" }}>
      <div className="card">
        <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Add New Game</h2>
        {error && <div style={{ color: "var(--accent-color)", marginBottom: "10px", textAlign: "center" }}>{error}</div>}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "8px", color: "var(--text-secondary)" }}>Game Name</label>
            <input name="name" value={form.name} onChange={handleChange} required placeholder="Enter game name..." />
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div>
              <label style={{ display: "block", marginBottom: "8px", color: "var(--text-secondary)" }}>Type</label>
              <select name="type" value={form.type} onChange={handleChange}>
                <option value="Arcade">Arcade</option>
                <option value="Puzzle">Puzzle</option>
                <option value="Shooter">Shooter</option>
                <option value="Strategy">Strategy</option>
                <option value="Racing">Racing</option>
              </select>
            </div>
  
            <div>
              <label style={{ display: "block", marginBottom: "8px", color: "var(--text-secondary)" }}>Difficulty</label>
              <select name="difficulty" value={form.difficulty} onChange={handleChange}>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>
  
          <div>
            <label style={{ display: "block", marginBottom: "8px", color: "var(--text-secondary)" }}>Image URL (optional)</label>
            <input name="image" value={form.image} onChange={handleChange} placeholder="https://example.com/image.png" />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "8px", color: "var(--text-secondary)" }}>Custom Route (optional)</label>
            <input name="customRoute" value={form.customRoute} onChange={handleChange} placeholder="/play/math" />
            <small style={{ color: "#666", display: "block", marginTop: "5px" }}>Example: /play/math (requires matching route in App.js)</small>
          </div>
  
          <button type="submit" className="btn btn-primary" style={{ marginTop: "10px" }}>
            Create Game
          </button>
        </form>
      </div>
    </div>
  );
}
