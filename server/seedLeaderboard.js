const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const bcrypt = require("bcryptjs");

const User = require("./src/models/User");
const Game = require("./src/models/Game");
const Score = require("./src/models/Score");

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Create sample users
    const usersData = [
      { username: "alice", email: "alice@example.com", password: "password1" },
      { username: "bob", email: "bob@example.com", password: "password2" },
      { username: "carol", email: "carol@example.com", password: "password3" },
    ];

    const users = [];
    for (const u of usersData) {
      let user = await User.findOne({ email: u.email });
      if (!user) {
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(u.password, salt);
        user = await User.create({ username: u.username, email: u.email, password: hash });
        console.log(`Created user ${u.email}`);
      } else {
        console.log(`User ${u.email} already exists`);
      }
      users.push(user);
    }

    // Fetch games
    const games = await Game.find({});
    if (!games || games.length === 0) {
      console.log("No games found - run the game seed scripts first");
      process.exit(1);
    }

    // Create random scores for leaderboard
    const scoresToCreate = [];
    for (const game of games) {
      // give each user a score for this game
      users.forEach((user, idx) => {
        const base = 1000 - idx * 100; // different scores
        const variance = Math.floor(Math.random() * 200);
        const scoreVal = base + variance;
        scoresToCreate.push({ user: user._id, game: game._id, score: scoreVal });
      });
    }

    // Insert scores
    for (const s of scoresToCreate) {
      const sc = new Score(s);
      await sc.save();
    }

    console.log(`Inserted ${scoresToCreate.length} score(s)`);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();