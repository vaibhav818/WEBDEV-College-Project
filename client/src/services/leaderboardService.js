import API from "./api";

const getLeaderboard = async (params) => {
  const res = await API.get("/leaderboard", { params });
  return res.data;
};

const submitScore = async (payload) => {
  const res = await API.post("/leaderboard", payload);
  return res.data;
};

const leaderboardService = { getLeaderboard, submitScore };
export default leaderboardService;
