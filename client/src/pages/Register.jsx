// client/src/pages/Register.jsx
import React, { useState, useContext } from "react";
import authService from "../services/authService";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await authService.register(form);
      // After successful registration, auto-login for convenience:
      const data = await authService.login({
        email: form.email,
        password: form.password
      });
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
          <h2>JOIN THE ARENA</h2>
          <p>Create your operator account and start competing.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label>OPERATOR NAME</label>
            <input 
              name="username" 
              placeholder="e.g. Maverick_X"
              value={form.username} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="auth-input-group">
            <label>EMAIL ADDRESS</label>
            <input 
              name="email" 
              type="email" 
              placeholder="operator@x-arena.com"
              value={form.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="auth-input-group">
            <label>PASSWORD</label>
            <input 
              name="password" 
              type="password" 
              placeholder="••••••••"
              value={form.password} 
              onChange={handleChange} 
              required 
              minLength={6}
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-btn-primary">
            INITIALIZE ENROLLMENT
          </button>
        </form>

        <div className="auth-footer">
          Already an authorized operator? 
          <Link to="/login">LOG IN HERE</Link>
        </div>
      </div>
    </div>
  );
}
