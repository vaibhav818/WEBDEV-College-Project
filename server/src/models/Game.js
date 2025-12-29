const mongoose = require("mongoose");

const GameSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Medium" },
  popularity: { type: Number, default: 0 },
  image: { type: String },
  customRoute: { type: String } // Optional: internal route for custom game logic
});

module.exports = mongoose.model("Game", GameSchema);
