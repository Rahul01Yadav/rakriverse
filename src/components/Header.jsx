
import React from "react";

export default function Header({
  title,
  profileName,
  setPage,
  onLogout,
  onMenuClick
}) {
  return (
    <header className="topbar">
      <div className="header-title-area">
        <button
          className="mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
          title="Toggle sidebar"
        >
          ☰
        </button>

        <div>
          <small>YOUR PLAYGROUND</small>
          <h2>{title}</h2>
        </div>
      </div>

      <div className="header-actions">
        <button className="logout-btn" onClick={onLogout}>
          <span>↪</span> Logout
        </button>

        <button
          className="avatar"
          onClick={() => setPage("Profile")}
          aria-label="Open profile"
        >
          {profileName?.[0]?.toUpperCase() || "U"}
        </button>
      </div>
    </header>
  );
}
