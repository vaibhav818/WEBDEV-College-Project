import React, { useState } from "react";
import { Link } from "react-router-dom";
import authService from "../services/authService";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      await authService.forgotPassword(email);
      setMessage("If an account exists with this email, an authorization override token has been sent.");
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to initiate override.");
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card-premium">
        <div className="auth-header">
          <h2>RESET ACCESS</h2>
          <p>Enter your email to receive an authorization override link.</p>
        </div>

        {!message ? (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-input-group">
              <label>SECURE EMAIL</label>
              <input 
                type="email" 
                placeholder="commander@arena.com"
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>

            {error && <div className="auth-error">{error}</div>}

            <button type="submit" className="auth-btn-primary" disabled={loading}>
              {loading ? "SENDING..." : "REQUEST OVERRIDE"}
            </button>
          </form>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              background: 'rgba(39, 245, 228, 0.1)', 
              border: '1px solid #27F5E4', 
              color: '#27F5E4',
              padding: '20px',
              borderRadius: '12px',
              marginBottom: '30px',
              fontFamily: 'Roboto',
              fontSize: '0.95rem'
            }}>
              {message}
            </div>
            <Link to="/login" className="auth-btn-primary" style={{ display: 'block', textDecoration: 'none' }}>
              RETURN TO LOGIN
            </Link>
          </div>
        )}

        <div className="auth-footer" style={{ marginTop: '24px' }}>
          Remember your credentials? 
          <Link to="/login">BACK TO TERMINAL</Link>
        </div>
      </div>
    </div>
  );
}
