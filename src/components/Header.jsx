import React from "react";

export default function Header({
  title,
  profileName,
  setPage,
  onLogout
}) {
  return (
    <header className="topbar">
      <div>
        <small>YOUR PLAYGROUND</small>
        <h2>{title}</h2>
      </div>

      <div className="header-actions">
        <button
          className="logout-btn"
          onClick={onLogout}
        >
          <span>↪</span> Logout
        </button>

        <button
          className="avatar"
          onClick={() => setPage("Profile")}
        >
          {profileName?.[0]?.toUpperCase() || "U"}
        </button>
      </div>
    </header>
  );
}