import React from "react";
export default function ProgressBar({
  value = 0,
  max = 100
}) {
  const percentage = Math.min(
    100,
    (value / max) * 100
  );

  return (
    <div className="progress-track">
      <div
        className="progress-fill"
        style={{
          width: `${percentage}%`
        }}
      />
    </div>
  );
}