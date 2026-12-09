
import React from "react";
import appConfig from "../config/appConfig";

const links = [
  "Home",
  "Explore",
  "Leaderboard",
  "Profile",
  "Others"
];

export default function Sidebar({
  page,
  setPage,
  isOpen,
  onClose
}) {
  const handleNavigation = (selectedPage) => {
    setPage(selectedPage);
    onClose?.();
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isOpen ? "sidebar-open" : ""}`}
      >
        <button
          className="sidebar-mobile-close"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          ✕
        </button>

        <button
          className="brand"
          onClick={() => handleNavigation("Home")}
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
              page === item ? "nav-item active" : "nav-item"
            }
            onClick={() => handleNavigation(item)}
          >
            {item}
          </button>
        ))}

        <div className="sidebar-bottom">
          <button
            className={
              page === "About" ? "nav-item active" : "nav-item"
            }
            onClick={() => handleNavigation("About")}
          >
            About
          </button>
        </div>
      </aside>
    </>
  );
}
