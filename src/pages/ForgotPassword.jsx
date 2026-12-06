
import React, { useState } from "react";

import {
  forgotPassword,
  verifyResetOTP,
  resetPassword
} from "../config/api";

import "../styles/Auth.css";

export default function ForgotPassword({ onBackToLogin }) {
  const [step, setStep] = useState("email");

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [resetToken, setResetToken] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Send password reset OTP
  const handleSendOTP = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const result = await forgotPassword({
        email: email.trim().toLowerCase()
      });

      setStep("otp");
      setSuccess(
        result.message ||
        "If an account exists with this email, a password reset OTP will be sent."
      );
    } catch (err) {
      setError(err.message || "Unable to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  // Verify password reset OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const result = await verifyResetOTP({
        email: email.trim().toLowerCase(),
        otp: otp.trim()
      });

      if (!result.resetToken) {
        throw new Error("Password reset authorization was not received.");
      }

      setResetToken(result.resetToken);
      setStep("reset");

      setSuccess(
        "OTP verified successfully. You can now create a new password."
      );
    } catch (err) {
      setError(err.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  // Resend password reset OTP
  const handleResendOTP = async () => {
    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const result = await forgotPassword({
        email: email.trim().toLowerCase()
      });

      setOtp("");

      setSuccess(
        result.message ||
        "If an account exists with this email, a new OTP will be sent."
      );
    } catch (err) {
      setError(err.message || "Unable to resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  // Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const result = await resetPassword({
        email: email.trim().toLowerCase(),
        resetToken,
        newPassword,
        confirmPassword
      });

      setSuccess(
        result.message ||
        "Password reset successfully. Please log in."
      );

      setStep("completed");
    } catch (err) {
      setError(err.message || "Unable to reset password.");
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

        <p className="auth-eyebrow">ACCOUNT SECURITY</p>

        {step === "email" && (
          <>
            <h2>Forgot Password?</h2>

            <p className="auth-description">
              Enter your registered email address.
              We will send you an OTP to reset your password.
            </p>

            <form onSubmit={handleSendOTP}>
              <div className="auth-field">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {error && <p className="auth-error">{error}</p>}
              {success && <p className="auth-success">{success}</p>}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading ? "Sending OTP..." : "Send OTP →"}
              </button>
            </form>
          </>
        )}

        {step === "otp" && (
          <>
            <h2>Verify OTP</h2>

            <p className="auth-description">
              Enter the password reset OTP sent to {email}.
              Please check your Inbox and Spam folder.
            </p>

            <form onSubmit={handleVerifyOTP}>
              <div className="auth-field">
                <label>6-Digit OTP</label>

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, ""))
                  }
                  required
                />
              </div>

              {error && <p className="auth-error">{error}</p>}
              {success && <p className="auth-success">{success}</p>}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading ? "Verifying..." : "Verify OTP →"}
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
          </>
        )}

        {step === "reset" && (
          <>
            <h2>Create New Password</h2>

            <p className="auth-description">
              Your OTP is verified. Create a strong new password.
            </p>

            <form onSubmit={handleResetPassword}>
              <div className="auth-field">
                <label>New Password</label>

                <input
                  type="password"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength={8}
                  required
                  autoComplete="new-password"
                />
              </div>

              <div className="auth-field">
                <label>Confirm New Password</label>

                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={8}
                  required
                  autoComplete="new-password"
                />
              </div>

              {error && <p className="auth-error">{error}</p>}
              {success && <p className="auth-success">{success}</p>}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading ? "Resetting..." : "Reset Password →"}
              </button>
            </form>
          </>
        )}

        {step === "completed" && (
          <>
            <h2>Password Reset Successful!</h2>

            <p className="auth-description">
              Your password has been updated.
              You can now log in using your new password.
            </p>

            {success && <p className="auth-success">{success}</p>}

            <button
              type="button"
              className="auth-submit"
              onClick={onBackToLogin}
            >
              Back to Login →
            </button>
          </>
        )}

        {step !== "completed" && (
          <p className="auth-switch">
            Remember your password?{" "}
            <button
              type="button"
              onClick={onBackToLogin}
              disabled={loading}
            >
              Back to Login
            </button>
          </p>
        )}

      </div>
    </section>
  );
}
