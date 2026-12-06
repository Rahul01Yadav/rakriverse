
import React from "react";

export default function Results({
  score,
  earnedXP,
  total,
  correct,
  onRetry,
  onHome
}) {
  const percentage = total
    ? Math.round((correct / total) * 100)
    : 0;

  const getMessage = () => {
    if (percentage === 100) return "Perfect Performance!";
    if (percentage >= 80) return "Brilliant Performance!";
    if (percentage >= 60) return "Great Job!";
    if (percentage >= 40) return "Good Effort!";
    return "Keep Practising!";
  };

  const getEmoji = () => {
    if (percentage === 100) return "🏆";
    if (percentage >= 80) return "🌟";
    if (percentage >= 60) return "🔥";
    if (percentage >= 40) return "💪";
    return "🚀";
  };

  return (
    <section className="results-page">
      <div className="results-card">

        <div className="results-trophy">
          {getEmoji()}
        </div>

        <p className="results-eyebrow">
          RaKriVerse • ROUND COMPLETE
        </p>

        <h1 className="results-title">
          {getMessage()}
        </h1>

        <p className="results-subtitle">
          You've completed your quiz. Here's how you performed!
        </p>

        <div className="results-score-box">
          <span className="results-score-label">
            TOTAL SCORE
          </span>

          <h2>{score}</h2>

          <span className="results-xp">
            ⚡ {earnedXP} XP EARNED
          </span>
        </div>

        <div className="results-stats">
          <div className="result-stat">
            <span className="result-stat-icon">✅</span>
            <strong>{correct}/{total}</strong>
            <span>Correct answers</span>
          </div>

          <div className="result-stat">
            <span className="result-stat-icon">🎯</span>
            <strong>{percentage}%</strong>
            <span>Accuracy</span>
          </div>

          <div className="result-stat">
            <span className="result-stat-icon">❌</span>
            <strong>{total - correct}</strong>
            <span>Incorrect</span>
          </div>
        </div>

        <div className="results-progress-section">
          <div className="results-progress-heading">
            <span>Your performance</span>
            <strong>{percentage}%</strong>
          </div>

          <div className="results-progress-track">
            <div
              className="results-progress-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <div className="results-actions">
          <button
            className="results-retry-button"
            onClick={onRetry}
          >
            Play Again <span>→</span>
          </button>

          <button
            className="results-home-button"
            onClick={onHome}
          >
            Back to Home
          </button>
        </div>

        <p className="results-footer">
          Keep playing. Keep learning. Keep winning.
        </p>

      </div>
    </section>
  );
}
