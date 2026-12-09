
import React from "react";
import { Instagram } from "lucide-react";
import "../styles/About.css";

export default function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <span className="about-label">THE PERSON BEHIND RAKRIVERSE</span>

        <h1>Meet the Founder</h1>

        <div className="founder-card">
          <div className="founder-avatar">
            KR
          </div>

          <h2>Lord Ram and Lord Krishna</h2>

          <p className="founder-role">
            Founder & Creator of RAKRIVERSE
          </p>

          <div className="founder-divider"></div>

          <p className="founder-description">
            A student developer passionate about technology,
            creativity and building meaningful digital experiences.
            RAKRIVERSE is a step towards making knowledge and
            entertainment more interactive and enjoyable.
          </p>

          <div className="founder-contact">
            <span>✉️</span>
            <a href="mailto:rakriverse@gmail.com">
              rakriverse@gmail.com
            </a>
          </div>

          {/* Instagram */}
          <div className="founder-contact instagram-contact">
            <Instagram size={19} />
            <a
              href="https://www.instagram.com/rakriverse/"
              target="_blank"
              rel="noopener noreferrer"
            >
              @rakriverse
            </a>
          </div>

        </div>
      </section>

      <section className="founder-story">
        <div className="story-card">
          <span className="story-icon"></span>
          <h3>Why RAKRIVERSE?</h3>
          <p>
            The idea behind RAKRIVERSE is to bring knowledge,
            entertainment and friendly competition together
            in one platform.
          </p>
        </div>

        <div className="story-card">
          <span className="story-icon"></span>
          <h3>The Vision</h3>
          <p>
            To create an engaging gaming experience where
            everyone can learn something new, challenge
            themselves and have fun.
          </p>
        </div>

        <div className="story-card">
          <span className="story-icon"></span>
          <h3>What's Ahead?</h3>
          <p>
            More quizzes, exciting game modes, competitions
            and new experiences. This is just the beginning.
          </p>
        </div>
      </section>

      <div className="about-footer">
        <img src="/logo.png" alt="RAKRIVERSE Logo" />
        <p>Play. Think. Guess. Compete.</p>
        <span>© {new Date().getFullYear()} RAKRIVERSE. All rights reserved.</span>
      </div>

    </div>
  );
}
