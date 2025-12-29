const Game = require("../models/Game");

// Get all games
exports.getGames = async (req, res) => {
  try {
    const filters = {};
    if (req.query.type) filters.type = req.query.type;
    if (req.query.difficulty) filters.difficulty = req.query.difficulty;

    const games = await Game.find(filters).sort({ popularity: -1 });
    res.json(games);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

// Create a new game
exports.createGame = async (req, res) => {
  try {
    const newGame = new Game(req.body);
    const game = await newGame.save();
    res.json(game);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

// 'Play' a game - simply increments popularity for now
exports.playGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ message: "Game not found" });

    game.popularity += 1;
    await game.save();

    res.json(game);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};
