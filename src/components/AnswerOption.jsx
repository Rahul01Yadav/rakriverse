import React from "react";
export default function AnswerOption({
  option,
  index,
  selected,
  correct,
  revealed,
  onClick
}) {
  let className = "answer-option";

  if (selected === option) {
    className += " selected";
  }

  if (revealed && option === correct) {
    className += " correct";
  } else if (revealed && selected === option) {
    className += " wrong";
  }

  return (
    <button
      className={className}
      onClick={onClick}
      disabled={revealed}
    >
      <b>{String.fromCharCode(65 + index)}.</b>{" "}
      {option}
    </button>
  );
}