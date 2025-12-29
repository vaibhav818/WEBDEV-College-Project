// client/src/pages/Login.jsx
import React, { useState, useContext } from "react";
import authService from "../services/authService";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await authService.login(form);
      login(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card-premium">
        <div className="auth-header">
          <h2>LOGIN</h2>
          <p>Return to the arena and continue your legacy.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label>EMAIL ADDRESS</label>
            <input 
              name="email" 
              type="email" 
              placeholder="commander@arena.com"
              value={form.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="auth-input-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label>PASSWORD</label>
              <Link to="/forgot-password" style={{ fontSize: '0.75rem', color: '#27F5E4', textDecoration: 'none', fontWeight: '500' }}>
                FORGOT PASSWORD?
              </Link>
            </div>
            <input 
              name="password" 
              type="password" 
              placeholder="••••••••"
              value={form.password} 
              onChange={handleChange} 
              required 
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-btn-primary">
            AUTHORIZE ACCESS
          </button>
        </form>

        <div className="auth-footer">
          Don't have an operator account? 
          <Link to="/register">JOIN THE ARENA</Link>
        </div>
      </div>
    </div>
  );
}
