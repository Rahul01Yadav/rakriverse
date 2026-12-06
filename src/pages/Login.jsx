
import React, { useState } from "react";
import { loginUser } from "../config/api";
import "../styles/Auth.css";

export default function Login({
  onRegister,
  onLoginSuccess,
  onForgotPassword
}) {
  const [formData, setFormData] = useState({
    identifier: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const result = await loginUser({
        identifier: formData.identifier.trim(),
        password: formData.password
      });

      if (onLoginSuccess) {
        onLoginSuccess(result);
      }
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">

        <div className="auth-brand">
          <span className="auth-logo">QV</span>
          <h1>RaKriVerse</h1>
        </div>

        <p className="auth-eyebrow">WELCOME BACK</p>

        <h2>Login to your account</h2>

        <p className="auth-description">
          Continue your journey, play quizzes and climb the leaderboard.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="auth-field">
            <label>Email or phone number</label>
            <input
              type="text"
              name="identifier"
              placeholder="Enter your email or phone"
              value={formData.identifier}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>

          <div className="auth-forgot">
            <button
              type="button"
              onClick={onForgotPassword}
            >
              Forgot Password?
            </button>
          </div>

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login →"}
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <button type="button" onClick={onRegister}>
            Create account
          </button>
        </p>

      </div>
    </section>
  );
}
