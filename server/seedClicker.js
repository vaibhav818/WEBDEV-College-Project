const mongoose = require("mongoose");
const connectDB = require("./src/config/db");
const Game = require("./src/models/Game");
require("dotenv").config();

const seedGame = async () => {
  try {
    await connectDB();
    
    const clickerGame = {
      name: "Speed Clicker 3000",
      type: "Arcade",
      difficulty: "Medium",
      popularity: 100,
      customRoute: "/play/clicker", // Matches Frontend Route
      image: "https://placehold.co/400x300/ff4757/white?text=Speed+Clicker"
    };

    // Check if exists
    let game = await Game.findOne({ name: clickerGame.name });
    if (game) {
      console.log("Game already exists. Updating...");
      game.customRoute = clickerGame.customRoute;
      await game.save();
    } else {
      console.log("Creating new game...");
      await Game.create(clickerGame);
    }

    console.log("Seed successful!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedGame();
