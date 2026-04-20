import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { GraduationScrollIcon, BulbIcon } from "@hugeicons/core-free-icons";
import "./Login.css";

export default function Login({ setAuth }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setAuth(true);
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">
            <HugeiconsIcon icon={GraduationScrollIcon} size={64} color="var(--accent)" />
          </div>
          <h1>Welcome Back!</h1>
          <p>Login to access your campus events dashboard</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="student@campus.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>

          <button type="submit" className="login-btn">
            Login to Dashboard
          </button>
        </form>

        <div className="login-footer">
          <p>Don't have an account? <a href="#">Sign up here</a></p>
        </div>

        <div className="demo-note">
          <HugeiconsIcon icon={BulbIcon} size={20} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} color="var(--text-h)" />
          <span>Demo: Click "Login to Dashboard" to access protected content</span>
        </div>
      </div>

      <div className="login-decoration">
        <div className="decoration-blob blob-1"></div>
        <div className="decoration-blob blob-2"></div>
        <div className="decoration-blob blob-3"></div>
      </div>
    </div>
  );
}