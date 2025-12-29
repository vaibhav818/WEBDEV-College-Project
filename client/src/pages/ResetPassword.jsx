import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import authService from "../services/authService";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      return setError("Passwords do not match.");
    }
    
    setError("");
    setLoading(true);

    try {
      await authService.resetPassword(token, password);
      alert("Terminal access restored! You can now log in with your new credentials.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Activation failed. Token might be invalid or expired.");
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card-premium">
        <div className="auth-header">
          <h2>AUTHORIZE NEW PASS</h2>
          <p>Update your operator credentials to regain access.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label>NEW PASSWORD</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              minLength={6}
            />
          </div>

          <div className="auth-input-group">
            <label>CONFIRM NEW PASSWORD</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              required 
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-btn-primary" disabled={loading}>
            {loading ? "UPDATING..." : "RESTORE ACCESS"}
          </button>
        </form>

        <div className="auth-footer">
          Back to Terminal? 
          <Link to="/login">LOG IN</Link>
        </div>
      </div>
    </div>
  );
}
