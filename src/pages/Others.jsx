
import React from "react";
import "../styles/Others.css";

const gameModes = [
     {
    id: "duo",
    title: "Duo Quiz Challenge",
    description: "Blue Team vs Red Team. One phone, two players.",
    icon: "⚔️",
    status: "Play Now"
  },
  {
    id: "guess",
    title: "Guess the Movie or Actor",
    description: "Identify movies and actors using clues.",
    icon: "🎬",
    status: "Coming Soon"
  },
  {
    id: "charades",
    title: "Dumb Charades",
    description: "Act it out and let others guess.",
    icon: "🎭",
    status: "Coming Soon"
  },
  {
    id: "unscramble",
    title: "Unscramble the Name",
    description: "Rearrange letters to find the answer.",
    icon: "🔤",
    status: "Coming Soon"
  },
  {
    id: "fill",
    title: "Fill in the Blanks",
    description: "Complete the missing words.",
    icon: "✍️",
    status: "Coming Soon"
  },
  {
    id: "draw",
    title: "Draw & Guess",
    description: "Draw clues and compete in two teams.",
    icon: "🎨",
    status: "Coming Soon"
  },
  {
    id: "order",
    title: "Arrange in Correct Order",
    description: "Put events in the correct sequence.",
    icon: "🔢",
    status: "Coming Soon"
  },
  {
    id: "truefalse",
    title: "True or False",
    description: "Test your knowledge with quick decisions.",
    icon: "⚖️",
    status: "Coming Soon"
  },
  {
    id: "higherlower",
    title: "Higher or Lower",
    description: "Predict which value is higher or lower.",
    icon: "📈",
    status: "Coming Soon"
  },
  {
    id: "emoji",
    title: "Emoji Challenge",
    description: "Decode movies and phrases from emojis.",
    icon: "🤩",
    status: "Coming Soon"
  },
 
];

export default function Others({ onDuoChallenge }) {
  return (
    <div className="others-page">

      <div className="others-header">
        <h1>🎮 Game Modes</h1>
        <p>
          Explore different ways to play, think and compete.
        </p>
      </div>

      <div className="game-modes-grid">

        {gameModes.map((game) => (
          <div
            className={`game-mode-card ${
              game.id === "duo" ? "playable-game" : ""
            }`}
            key={game.id}
            onClick={
              game.id === "duo"
                ? onDuoChallenge
                : undefined
            }
            role={game.id === "duo" ? "button" : undefined}
            tabIndex={game.id === "duo" ? 0 : undefined}
            onKeyDown={(event) => {
              if (
                game.id === "duo" &&
                (event.key === "Enter" || event.key === " ")
              ) {
                event.preventDefault();
                onDuoChallenge();
              }
            }}
          >

            <div className="game-mode-icon">
              {game.icon}
            </div>

            <div className="game-mode-info">
              <h3>{game.title}</h3>
              <p>{game.description}</p>
            </div>

            <span className="game-mode-status">
              {game.status}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}
