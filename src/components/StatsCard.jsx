import React from "react";
export default function StatsCard({
  icon,
  label,
  value,
  note
}) {
  return (
    <div className="stat-card">
      <div className="stat-icon">
        {icon}
      </div>

      <div>
        <p className="muted small">
          {label}
        </p>

        <h2>{value}</h2>

        <p className="muted tiny">
          {note}
        </p>
      </div>
    </div>
  );
}