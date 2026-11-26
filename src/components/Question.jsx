import { useState, useEffect } from "react";

const LETTERS = ["A", "B", "C", "D"];

export default function Question({
  data,
  selected,
  timeLimit,
  onAnswer,
  onNext,
  isLast,
}) {
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const answered = selected !== undefined; // null means "timed out"

  // Countdown: runs again every time timeLeft changes.
  useEffect(() => {
    if (answered) return; // stop the clock once answered

    if (timeLeft === 0) {
      onAnswer(null); // time ran out
      return;
    }

    const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timerId); // cleanup avoids stray timers
  }, [timeLeft, answered]);

  // Pick a CSS class for each option based on the current situation.
  function optionClass(index) {
    if (!answered) return "option";
    if (index === data.answer) return "option correct";
    if (index === selected) return "option wrong";
    return "option dim";
  }

  return (
    <section className="card">
      <p className="topic-label">{data.category}</p>
      <div className={timeLeft <= 5 && !answered ? "timer urgent" : "timer"}>
        <div
          className="timer-fill"
          style={{ width: `${(timeLeft / timeLimit) * 100}%` }}
        />
        <span>{timeLeft}s</span>
      </div>

      <h2>{data.question}</h2>

      <div className="options">
        {data.options.map((text, index) => (
          <button
            key={index}
            className={optionClass(index)}
            disabled={answered}
            onClick={() => onAnswer(index)}
          >
            <span className="letter">{LETTERS[index]}</span>
            {text}
          </button>
        ))}
      </div>

      {answered && (
        <div className="feedback" role="status">
          <p>
            {selected === null
              ? "Time's up. The correct answer is highlighted."
              : selected === data.answer
              ? "Correct."
              : "Not quite. The correct answer is highlighted."}
          </p>
          <button className="btn-primary" onClick={onNext}>
            {isLast ? "See results" : "Next question"}
          </button>
        </div>
      )}
    </section>
  );
}
