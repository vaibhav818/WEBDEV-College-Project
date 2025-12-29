const express = require("express");
const router = express.Router();
const { getGames, createGame, playGame } = require("../controllers/gameController");
const auth = require("../middleware/authMiddleware");

// Public: Get all games
router.get("/", getGames);

// Protected: Create game (Admin only? For now just auth)
router.post("/", auth, createGame);

// Protected: Play game (increment popularity)
router.post("/:id/play", auth, playGame);

module.exports = router;
