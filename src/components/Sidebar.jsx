
import React from "react";
import appConfig from "../config/appConfig";

const links = [
  "Home",
  "Explore",
  "Leaderboard",
  "Profile",
  "Others"
];

export default function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <button
        className="brand"
        onClick={() => setPage("Home")}
        aria-label="RAKRIVERSE Home"
      >
        <img
          src="/logo.png"
          alt="RAKRIVERSE Logo"
          className="sidebar-logo"
        />

        <span className="brand-name">
          {appConfig.name}
        </span>
      </button>

      <p className="muted">MENU</p>

      {links.map((item) => (
        <button
          key={item}
          className={
            page === item
              ? "nav-item active"
              : "nav-item"
          }
          onClick={() => setPage(item)}
        >
          {item === "Others"
            ? "Others"
            : item === "About"
              ? "About"
              : item}
        </button>
      ))}
      <div className="sidebar-bottom">
        <button
          className={page === "About" ? "nav-item active" : "nav-item"}
          onClick={() => setPage("About")}
        >
          About
        </button>
      </div>
    </aside>
  );
}

