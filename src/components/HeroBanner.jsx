import React from "react";
export default function HeroBanner({ onPlay }) {
  return (
    <section className="hero-banner">
      <p className="eyebrow">
        THE DAILY BRAIN BOOST
      </p>

      <h1>
        Small breaks.
        <br />
        <span>Big brain energy.</span>
      </h1>

      <p>
        Challenge yourself with fresh questions
        and climb the ranks.
      </p>

      <button
        className="primary-button"
        onClick={onPlay}
      >
        Start a challenge →
      </button>
    </section>
  );
}