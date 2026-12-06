
import React, { useState } from "react";
import {
  registerUser,
  verifyRegistrationOTP,
  resendRegistrationOTP
} from "../config/api";

import "../styles/Auth.css";

export default function Register({ onLogin, onRegisterSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("register");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // STEP 1: REGISTER ACCOUNT
  
// STEP 1: REGISTER ACCOUNT
const handleRegister = async (e) => {
  e.preventDefault();

  setError("");
  setSuccess("");

  const { name, email, password, confirmPassword } = formData;

  if (password !== confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  if (password.length < 8) {
    setError("Password must contain at least 8 characters.");
    return;
  }

  const cleanEmail = email.trim().toLowerCase();

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    cleanEmail
  );

  if (!isValidEmail) {
    setError("Enter a valid email address.");
    return;
  }

  try {
    setLoading(true);

    const result = await registerUser({
      name: name.trim(),
      email: cleanEmail,
      password,
      confirmPassword
    });

    setStep("otp");
    setSuccess(
  "A new OTP has been sent! Please check your Inbox and Spam folder."
);

  } catch (err) {
    const message = err.message || "Registration failed.";

    // Existing account waiting for email verification
    if (
      message.toLowerCase().includes("awaiting verification")
    ) {
      setStep("otp");
      setOtp("");
      setSuccess(
  "Your account has been created! Click Resend OTP to receive your verification code. Please check your Inbox and Spam folder."
);
    } else {
      setError(message);
    }

  } finally {
    setLoading(false);
  }
};


  // STEP 2: VERIFY EMAIL OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const result = await verifyRegistrationOTP({
        email: formData.email.trim().toLowerCase(),
        otp
      });

      setSuccess(
        result.message || "Email verified successfully!"
      );

      if (onRegisterSuccess) {
        onRegisterSuccess(result);
      }
    } catch (err) {
      setError(err.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  // RESEND OTP
  const handleResendOTP = async () => {
    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const result = await resendRegistrationOTP({
        email: formData.email.trim().toLowerCase()
      });

      setSuccess(
  "OTP sent successfully! Please check your Inbox and Spam folder."
);

      setOtp("");
    } catch (err) {
      setError(err.message || "Unable to resend OTP.");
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

        <p className="auth-eyebrow">YOUR GAME STARTS HERE</p>

        {step === "register" ? (
          <>
            <h2>Create your account</h2>

            <p className="auth-description">
              Join RaKriVerse, challenge yourself and climb the leaderboard.
            </p>

            <form onSubmit={handleRegister}>

              <div className="auth-field">
                <label>Full name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </div>

              <div className="auth-field">
                <label>Email address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="auth-field">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                />
              </div>

              <div className="auth-field">
                <label>Confirm password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                />
              </div>

              {error && (
                <p className="auth-error">{error}</p>
              )}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create account →"}
              </button>

            </form>
          </>
        ) : (
          <>
            <h2>Verify your email</h2>

            <p className="auth-description">
              We've sent a 6-digit verification code to:
              <br />
              <strong>{formData.email}</strong>
            </p>

            <form onSubmit={handleVerifyOTP}>

              <div className="auth-field">
                <label>Enter verification code</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, ""))
                  }
                  required
                  autoComplete="one-time-code"
                />
              </div>

              {error && (
                <p className="auth-error">{error}</p>
              )}

              {success && (
                <p className="auth-success">{success}</p>
              )}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading ? "Verifying..." : "Verify email →"}
              </button>

            </form>

            <button
              type="button"
              className="auth-resend"
              onClick={handleResendOTP}
              disabled={loading}
            >
              Resend OTP
            </button>

            <button
              type="button"
              className="auth-back"
              onClick={() => {
                setStep("register");
                setOtp("");
                setError("");
                setSuccess("");
              }}
              disabled={loading}
            >
              ← Back to registration
            </button>
          </>
        )}

        <p className="auth-switch">
          Already have an account?{" "}
          <button type="button" onClick={onLogin}>
            Log in
          </button>
        </p>

      </div>
    </section>
  );
}
