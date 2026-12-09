
import React, { useState } from "react";

import AnswerOption from "./AnswerOption";
import ProgressBar from "./ProgressBar";

export default function QuizQuestion({
  question,
  index,
  total,
  onAnswer,
  onExit
}) {
  const [selected, setSelected] = useState("");
  const [textAnswer, setTextAnswer] = useState("");
  const [show, setShow] = useState(false);

  // Default missing question types to MCQ
  const questionType = question.type || "mcq";

  const isText = questionType === "unscramble";

  const answer = isText
    ? textAnswer.trim().toUpperCase()
    : selected;

  const isCorrect =
    answer.toLowerCase() ===
    String(question.answer || "").toLowerCase();

  return (
    <div className="quiz-shell">
      <button
        className="text-button"
        onClick={onExit}
      >
        ← Exit quiz
      </button>

      <p className="muted">
        QUESTION {index + 1} OF {total}
      </p>

      <ProgressBar
        value={index + 1}
        max={total}
      />

      <section className="quiz-card">
        <p className="eyebrow">
          {questionType.toUpperCase()}
        </p>

        <h1>{question.question}</h1>

        {isText ? (
          <input
            className="answer-input"
            value={textAnswer}
            onChange={(event) =>
              setTextAnswer(event.target.value)
            }
            placeholder="Type your answer..."
            disabled={show}
          />
        ) : (
          <div className="answer-grid">
            {(question.options || []).map((option, i) => (
              <AnswerOption
                key={option}
                option={option}
                index={i}
                selected={selected}
                correct={question.answer}
                revealed={show}
                onClick={() => setSelected(option)}
              />
            ))}
          </div>
        )}

        {show && (
          <div className="explanation">
            <b>
              {isCorrect
                ? "Correct! +100 score"
                : `Answer: ${question.answer}`}
            </b>

            <p>{question.explanation}</p>
          </div>
        )}

        {!show ? (
          <button
            className="primary-button full"
            disabled={!answer}
            onClick={() => setShow(true)}
          >
            Lock answer
          </button>
        ) : (
          <button
            className="primary-button full"
            onClick={() => onAnswer(answer)}
          >
            Continue →
          </button>
        )}
      </section>
    </div>
  );
}
