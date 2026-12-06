
import React from "react";

export default function DailyChallenge({
  onStart,
  completed = false,
  score = 0,
  onHome
}) {
  return (
    <section className="section-block daily-page">
      <button
        className="text-button"
        onClick={onHome}
      >
        ← Back to Home
      </button>

      <div className="daily-hero">
        <span className="daily-large-icon">🏆</span>

        <p className="eyebrow">RaKriVerse DAILY MISSION</p>

        <h1 className="page-title">
          Daily Challenge
        </h1>

        <p className="muted">
          A new day, a new challenge. Test your knowledge
          with 10 carefully selected questions.
        </p>

        <div className="daily-details">
          <div>
            <strong>10</strong>
            <span>Questions</span>
          </div>

          <div>
            <strong>100</strong>
            <span>XP per correct answer</span>
          </div>

          <div>
            <strong>1</strong>
            <span>Attempt per day</span>
          </div>
        </div>

        {completed ? (
          <div className="daily-completed">
            <h2>Challenge completed! 🎉</h2>

            <p>
              You have earned {score} XP today.
              Come back tomorrow for a new challenge!
            </p>

            <button
              className="primary-button"
              onClick={onHome}
            >
              Back to Home
            </button>
          </div>
        ) : (
          <button
            className="primary-button daily-start-button"
            onClick={onStart}
          >
            Start Daily Challenge →
          </button>
        )}
      </div>
    </section>
  );
}
