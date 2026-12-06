

import React from "react";

import HeroBanner from "../components/HeroBanner";
import StatsCard from "../components/StatsCard";
import CategoryCard from "../components/CategoryCard";
import { categories } from "../data/questions";

export default function Home({
  setPage,
  startCategory,
  profileName,
  stats
}) {
  return (
    <>
      <HeroBanner onPlay={() => setPage("Explore")} />

      {/* Daily Challenge */}
      <section className="daily-challenge-card">
        <div className="daily-challenge-info">
          <span className="daily-icon">📅</span>

          <div>
            <p className="eyebrow">YOUR DAILY MISSION</p>
            <h2>Daily Challenge</h2>
            <p className="muted">
              10 questions. One challenge. New rewards every day!
            </p>
          </div>
        </div>

        <button
          className="primary-button"
          onClick={() => setPage("DailyChallenge")}
        >
          Play Daily Challenge →
        </button>
      </section>

      <section className="stats-grid">
        <StatsCard
          icon="⚡"
          label="TOTAL XP"
          value={stats.xp}
          note="Keep collecting points"
        />

        <StatsCard
          icon="🏆"
          label="QUIZZES PLAYED"
          value={stats.played}
          note="Every round counts"
        />

        <StatsCard
          icon="🔥"
          label="CURRENT STREAK"
          value={`${stats.currentStreak || 0} days`}
          note="Keep your daily streak alive"
        />

        <StatsCard
          icon="🎯"
          label="ACCURACY"
          value={`${stats.accuracy}%`}
          note="Aim for a perfect round"
        />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PICK YOUR ARENA</p>
            <h2>Explore categories</h2>
          </div>

          <button
            className="text-button"
            onClick={() => setPage("Explore")}
          >
            View all →
          </button>
        </div>

        <div className="category-grid">
          {categories.map(category => (
            <CategoryCard
              key={category.id}
              category={category}
              onClick={startCategory}
            />
          ))}
        </div>
      </section>

      <div className="welcome-strip">
        👋
        <div>
          <b>Welcome to RaKriVerse, {profileName}!</b>
          <p className="muted small">
            Your next personal best is one question away.
          </p>
        </div>
      </div>
    </>
  );
}
