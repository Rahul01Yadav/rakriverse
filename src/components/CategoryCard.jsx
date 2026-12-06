import React from "react";

export default function CategoryCard({ category, onClick }) {
  return (
    <button
      className={`category-card ${category.color || ""}`}
      onClick={() => onClick(category)}
    >
      <span className="category-emoji">{category.icon}</span>

      <b>{category.name}</b>

      <span className="muted tiny">
        {category.subs?.length || 0} subcategories
      </span>

      <span className="card-arrow">↗</span>
    </button>
  );
}
