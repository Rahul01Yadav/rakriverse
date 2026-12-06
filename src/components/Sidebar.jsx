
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
      >
        {appConfig.name}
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
          {item === "Others" ? "🎮 Others" : item}
        </button>
      ))}
    </aside>
  );
}
