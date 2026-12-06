import React from "react";
import QuizQuestion from "../components/QuizQuestion";

export default function Quiz({
  questions,
  index,
  onAnswer,
  onExit
}) {
  if (!questions[index]) {
    return null;
  }

  return (
    <QuizQuestion
      key={questions[index].id}
      question={questions[index]}
      index={index}
      total={questions.length}
      onAnswer={onAnswer}
      onExit={onExit}
    />
  );
}