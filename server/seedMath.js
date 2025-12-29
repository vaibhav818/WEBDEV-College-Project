const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const Game = require("./src/models/Game");

const seedMathGame = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/onlinegaming");
    console.log("Connected to MongoDB...");

    const mathGame = {
      name: "Rapid Math",
      type: "Arcade",
      difficulty: "Medium",
      popularity: 150,
      image: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?q=80&w=2000&auto=format&fit=crop",
      customRoute: "/play/math"
    };

    // Check if it exists
    const existing = await Game.findOne({ name: "Rapid Math" });
    if (existing) {
      console.log("Rapid Math already exists. Updating...");
      await Game.updateOne({ name: "Rapid Math" }, mathGame);
    } else {
      console.log("Inserting Rapid Math...");
      await Game.create(mathGame);
    }

    console.log("Seed successful!");
    process.exit();
  } catch (err) {
    console.error("Error seeding:", err);
    process.exit(1);
  }
};

seedMathGame();
