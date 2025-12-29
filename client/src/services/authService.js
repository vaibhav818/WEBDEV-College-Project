// client/src/services/authService.js
import API from "./api";

const register = async (payload) => {
  const res = await API.post("/auth/register", payload);
  return res.data;
};

const login = async (payload) => {
  const res = await API.post("/auth/login", payload);
  return res.data;
};

const forgotPassword = async (email) => {
  const res = await API.post("/auth/forgot-password", { email });
  return res.data;
};

const resetPassword = async (token, password) => {
  const res = await API.post(`/auth/reset-password/${token}`, { password });
  return res.data;
};

const authService = { register, login, forgotPassword, resetPassword };
export default authService;
