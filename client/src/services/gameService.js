import API from "./api";

const getGames = async (params) => {
  const res = await API.get("/games", { params });
  return res.data;
};

const createGame = async (payload) => {
  const res = await API.post("/games", payload);
  return res.data;
};

const playGame = async (id) => {
  const res = await API.post(`/games/${id}/play`);
  return res.data;
};

const gameService = { getGames, createGame, playGame };
export default gameService;
