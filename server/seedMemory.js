const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const Game = require("./src/models/Game");

const seedMemoryGame = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/onlinegaming");
    console.log("Connected to MongoDB...");

    const memoryGame = {
      name: "Memory Flip",
      type: "Puzzle",
      difficulty: "Medium",
      popularity: 210,
      image: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?q=80&w=2000&auto=format&fit=crop",
      customRoute: "/play/memory"
    };

    // Check if it exists
    const existing = await Game.findOne({ name: "Memory Flip" });
    if (existing) {
      console.log("Memory Flip already exists. Updating...");
      await Game.updateOne({ name: "Memory Flip" }, memoryGame);
    } else {
      console.log("Inserting Memory Flip...");
      await Game.create(memoryGame);
    }

    console.log("Seed successful!");
    process.exit();
  } catch (err) {
    console.error("Error seeding:", err);
    process.exit(1);
  }
};

seedMemoryGame();
