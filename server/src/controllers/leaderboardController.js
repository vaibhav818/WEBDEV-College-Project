const Score = require("../models/Score");
const User = require("../models/User");

// Get Leaderboard
// Get Leaderboard (Highest Score per User)
exports.getLeaderboard = async (req, res) => {
  try {
    const { gameId } = req.query;
    
    // Build match stage
    const matchStage = {};
    if (gameId) {
      const mongoose = require("mongoose");
      matchStage.game = new mongoose.Types.ObjectId(gameId);
    }

    const scores = await Score.aggregate([
      { $match: matchStage },
      { $sort: { score: -1 } },
      {
        $group: {
          _id: "$user",
          score: { $first: "$score" },
          game: { $first: "$game" },
          date: { $first: "$date" }
        }
      },
      { $sort: { score: -1 } },
      { $limit: 20 },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $lookup: {
          from: "games",
          localField: "game",
          foreignField: "_id",
          as: "game"
        }
      },
      { $unwind: "$game" },
      {
        $project: {
          _id: 1,
          score: 1,
          date: 1,
          "user.username": 1,
          "game.name": 1
        }
      }
    ]);
      
    res.json(scores);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// Submit Score
exports.submitScore = async (req, res) => {
  try {
    const { gameId, score } = req.body;
    
    // Create score entry
    const newScore = new Score({
      user: req.user.id,
      game: gameId,
      score,
    });
    await newScore.save();

    // Update User's total points (cumulative logic)
    const user = await User.findById(req.user.id);
    if (user) {
      user.points += score;
      await user.save();
    }

    // TODO: Socket.io emit update here

    res.json(newScore);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
