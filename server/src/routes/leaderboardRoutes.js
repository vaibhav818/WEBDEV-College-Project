const express = require("express");
const router = express.Router();
const { getLeaderboard, submitScore } = require("../controllers/leaderboardController");
const auth = require("../middleware/authMiddleware");

// Public: Get leaderboard
router.get("/", getLeaderboard);

// Protected: Submit score
router.post("/", auth, submitScore);

module.exports = router;
