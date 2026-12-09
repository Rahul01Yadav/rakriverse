
import React, { useState, useEffect } from "react";
import { changePassword, updateProfile } from "../config/api";

export default function Profile({
  profileName,
  setProfileName,
  onProfileUpdated,
  stats,
  currentUser
}) {
  const [activeTab, setActiveTab] = useState("Overview");

  const [formData, setFormData] = useState({
    name: profileName || "",
    email: currentUser?.email || "",
    phone: currentUser?.phone || ""
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    setFormData({
      name: profileName || "",
      email: currentUser?.email || "",
      phone: currentUser?.phone || ""
    });
  }, [profileName, currentUser]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setMessage("");
  };

  const handleCancel = () => {
    setFormData({
      name: profileName || "",
      email: currentUser?.email || "",
      phone: currentUser?.phone || ""
    });
    setMessage("");
  };

  // SAVE DISPLAY NAME TO MONGODB
  const handleSave = async (e) => {
    e.preventDefault();

    setMessage("");

    const updatedName = formData.name.trim();

    if (!updatedName) {
      setMessage("Display name cannot be empty.");
      return;
    }

    if (updatedName.length > 40) {
      setMessage("Display name cannot exceed 40 characters.");
      return;
    }

    const token = localStorage.getItem("quizverse_token");

    if (!token) {
      setMessage("Session expired. Please log in again.");
      return;
    }

    try {
      setSavingProfile(true);

      const updatedUser = await updateProfile(
        { name: updatedName },
        token
      );

      setFormData((previous) => ({
        ...previous,
        name: updatedUser.name
      }));

      // Update the name displayed in the app
      setProfileName?.(updatedUser.name);

      // Update the complete user object in App.jsx
      onProfileUpdated?.(updatedUser);

      setMessage("Display name updated successfully!");

    } catch (error) {
      setMessage(
        error.message || "Unable to update display name."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    setPasswordMessage("");
    setPasswordError("");

    if (passwordData.newPassword.length < 8) {
      setPasswordError("New password must contain at least 8 characters.");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    if (passwordData.currentPassword === passwordData.newPassword) {
      setPasswordError("New password must be different from your current password.");
      return;
    }

    try {
      setPasswordLoading(true);

      const token = localStorage.getItem("quizverse_token");

      if (!token) {
        throw new Error("Session expired. Please log in again.");
      }

      const result = await changePassword(passwordData, token);

      setPasswordMessage(
        result.message || "Password changed successfully!"
      );

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });

    } catch (error) {
      setPasswordError(error.message || "Unable to change password.");
    } finally {
      setPasswordLoading(false);
    }
  };

  const rewards = currentUser?.rewards || [];

  const rewardDetails = {
    first_victory: {
      icon: "🏆",
      title: "First Victory",
      description: "Complete your first quiz"
    },
    perfect_score: {
      icon: "🎯",
      title: "Perfect Score",
      description: "Get every question correct"
    },
    xp_collector: {
      icon: "⚡",
      title: "XP Collector",
      description: "Earn experience points"
    },
    streak_7: {
      icon: "🔥",
      title: "7 Day Streak",
      description: "Play quizzes for 7 days"
    }
  };

  return (
    <section className="profile-page">

      {/* PROFILE NAVIGATION */}
      <div className="profile-navigation">
        <button
          className={activeTab === "Overview" ? "active" : ""}
          onClick={() => setActiveTab("Overview")}
        >
          <span>▦</span> Overview
        </button>

        <button
          className={activeTab === "Personal" ? "active" : ""}
          onClick={() => setActiveTab("Personal")}
        >
          <span>👤</span> Personal Details
        </button>

        <button
          className={activeTab === "Security" ? "active" : ""}
          onClick={() => setActiveTab("Security")}
        >
          <span>🔒</span> Security
        </button>
      </div>

      {/* OVERVIEW */}
      {activeTab === "Overview" && (
        <>
          <div className="profile-hero">
            <div className="profile-avatar profile-avatar-placeholder">
              {profileName?.[0]?.toUpperCase() || "U"}
            </div>

            <div className="profile-identity">
              <span className="profile-eyebrow">
                RaKriVerse PLAYER
              </span>

              <h1>{profileName || "Player"}</h1>

              <p>
                {currentUser?.email ||
                  currentUser?.phone ||
                  "Player account"}
              </p>

              <span className="profile-status">
                <span></span> Active Player
              </span>
            </div>

            <div className="profile-member">
              <span>MEMBER SINCE</span>
              <strong>
                {currentUser?.createdAt
                  ? new Date(currentUser.createdAt).toLocaleDateString(
                    "en-IN",
                    { month: "short", year: "numeric" }
                  )
                  : "RaKriVerse"}
              </strong>
            </div>
          </div>

          <div className="profile-section-heading">
            <div>
              <h2>Player Statistics</h2>
              <p>Your gaming progress at a glance</p>
            </div>
          </div>

          <div className="profile-stats-grid">
            <div className="profile-stat-card xp-card">
              <div className="profile-stat-icon">⚡</div>
              <span>Total Experience</span>
              <strong>
                {Number(stats?.xp || 0).toLocaleString("en-IN")}
              </strong>
              <small>Experience Points</small>
            </div>

            <div className="profile-stat-card">
              <div className="profile-stat-icon">🪙</div>
              <span>Total Coins</span>
              <strong>
                {Number(stats?.coins || currentUser?.coins || 0).toLocaleString("en-IN")}
              </strong>
              <small>Available coins</small>
            </div>

            <div className="profile-stat-card">
              <div className="profile-stat-icon">🏅</div>
              <span>Current Rank</span>
              <strong>
                {stats?.rank || currentUser?.rank || "Bronze"}
              </strong>
              <small>
                Level {stats?.rankLevel || currentUser?.rankLevel || "V"}
              </small>
            </div>

            <div className="profile-stat-card">
              <div className="profile-stat-icon">🎮</div>
              <span>Quizzes Played</span>
              <strong>{stats?.played || 0}</strong>
              <small>Total completed quizzes</small>
            </div>

            <div className="profile-stat-card">
              <div className="profile-stat-icon">🎯</div>
              <span>Accuracy</span>
              <strong>{stats?.accuracy || 0}%</strong>
              <small>Overall correct answers</small>
            </div>

            <div className="profile-stat-card">
              <div className="profile-stat-icon">🔥</div>
              <span>Current Streak</span>
              <strong>{stats?.currentStreak || 0} days</strong>
              <small>
                Longest: {stats?.longestStreak || 0} days
              </small>
            </div>
          </div>

          <div className="profile-section-heading">
            <div>
              <h2>My Rewards 🏆</h2>
              <p>Achievements unlocked during your journey</p>
            </div>

            <span className="reward-count">
              {rewards.length} Unlocked
            </span>
          </div>

          <div className="profile-rewards">
            {rewards.length > 0 ? (
              rewards.map((rewardId) => {
                const reward = rewardDetails[rewardId];

                if (!reward) return null;

                return (
                  <div className="reward-card" key={rewardId}>
                    <div className="reward-icon">
                      {reward.icon}
                    </div>

                    <div>
                      <strong>{reward.title}</strong>
                      <p>{reward.description}</p>
                    </div>

                    <span className="reward-unlocked">
                      UNLOCKED
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="profile-empty-rewards">
                <span>🎖️</span>
                <div>
                  <strong>Your collection starts here!</strong>
                  <p>
                    Complete challenges and unlock achievements.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="profile-section-heading">
            <div>
              <h2>Account Information</h2>
              <p>Your registered account details</p>
            </div>
          </div>

          <div className="profile-account-card">
            <div className="profile-account-row">
              <div className="account-detail-icon">👤</div>
              <div className="account-detail">
                <span>Display Name</span>
                <strong>{profileName || "Not set"}</strong>
              </div>
            </div>

            <div className="profile-account-row">
              <div className="account-detail-icon">✉️</div>
              <div className="account-detail">
                <span>Email Address</span>
                <strong>{currentUser?.email || "Not added"}</strong>
              </div>
              <span className="account-verification">
                {currentUser?.isEmailVerified
                  ? "Verified"
                  : "Unverified"}
              </span>
            </div>

            <div className="profile-account-row">
              <div className="account-detail-icon">📱</div>
              <div className="account-detail">
                <span>Phone Number</span>
                <strong>{currentUser?.phone || "Not added"}</strong>
              </div>
              <span className="account-verification">
                {currentUser?.isPhoneVerified
                  ? "Verified"
                  : "Unverified"}
              </span>
            </div>
          </div>

          <div className="profile-security-note">
            <span>🔒</span>
            <p>
              Your account information is private and protected.
            </p>
          </div>
        </>
      )}

      {/* PERSONAL DETAILS */}
      {activeTab === "Personal" && (
        <div className="profile-settings-panel">

          <div className="settings-page-heading">
            <div>
              <h2>Personal Details</h2>
              <p>
                Manage your personal information and account identity.
              </p>
            </div>
            <span className="settings-heading-icon">👤</span>
          </div>

          <form className="personal-details-form" onSubmit={handleSave}>

            <div className="settings-field">
              <label htmlFor="profile-name">Display Name</label>
              <input
                id="profile-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your display name"
                required
                maxLength={40}
              />
              <small>This is the name other players see.</small>
            </div>

            <div className="settings-field">
              <label htmlFor="profile-email">Email Address</label>
              <input
                id="profile-email"
                type="email"
                name="email"
                value={formData.email}
                readOnly
                placeholder="Email address"
              />
              <small>
                {currentUser?.isEmailVerified
                  ? "Your email is verified."
                  : "Your email is currently unverified."}
              </small>
            </div>

            <div className="settings-field">
              <label htmlFor="profile-phone">Phone Number</label>
              <input
                id="profile-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                readOnly
                placeholder="Phone number"
              />
              <small>
                {currentUser?.isPhoneVerified
                  ? "Your phone number is verified."
                  : "Your phone number is currently unverified."}
              </small>
            </div>

            {message && (
              <div className="settings-message">
                {message}
              </div>
            )}

            <div className="settings-form-actions">
              <button
                type="button"
                className="settings-cancel-btn"
                onClick={handleCancel}
                disabled={savingProfile}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="settings-save-btn"
                disabled={savingProfile}
              >
                {savingProfile ? "Saving..." : "Save Changes"}
              </button>
            </div>

          </form>
        </div>
      )}

      {/* SECURITY */}
      {activeTab === "Security" && (
        <div className="profile-settings-panel">

          <div className="settings-page-heading">
            <div>
              <h2>Security Settings</h2>
              <p>
                Update your password to keep your RaKriVerse account secure.
              </p>
            </div>
            <span className="settings-heading-icon">🔒</span>
          </div>

          <form
            className="personal-details-form"
            onSubmit={handlePasswordChange}
          >

            <div className="settings-field">
              <label htmlFor="current-password">
                Current Password
              </label>
              <div className="password-input-wrapper">
                <input
                  id="current-password"
                  type={showCurrentPassword ? "text" : "password"}
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value
                    })
                  }
                  placeholder="Enter current password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="settings-field">
              <label htmlFor="new-password">
                New Password
              </label>
              <div className="password-input-wrapper">
                <input
                  id="new-password"
                  type={showNewPassword ? "text" : "password"}
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value
                    })
                  }
                  placeholder="Enter new password"
                  minLength={8}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? "Hide" : "Show"}
                </button>
              </div>
              <small>Minimum 8 characters.</small>
            </div>

            <div className="settings-field">
              <label htmlFor="confirm-password">
                Confirm New Password
              </label>
              <div className="password-input-wrapper">
                <input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirmPassword: e.target.value
                    })
                  }
                  placeholder="Confirm new password"
                  minLength={8}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {passwordError && (
              <div className="settings-message">
                {passwordError}
              </div>
            )}

            {passwordMessage && (
              <div className="settings-message">
                {passwordMessage}
              </div>
            )}

            <div className="settings-form-actions">
              <button
                type="button"
                className="settings-cancel-btn"
                onClick={() => {
                  setPasswordData({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: ""
                  });
                  setPasswordError("");
                  setPasswordMessage("");
                }}
                disabled={passwordLoading}
              >
                Clear
              </button>

              <button
                type="submit"
                className="settings-save-btn"
                disabled={passwordLoading}
              >
                {passwordLoading
                  ? "Updating..."
                  : "Update Password"}
              </button>
            </div>

          </form>

        </div>
      )}

    </section>
  );
}
