export default function Results({ questions, answers, score, onRestart }) {
  const total = questions.length;
  const percent = Math.round((score / total) * 100);

  let message = "Keep practising. Review the answers below and try again.";
  if (percent >= 80) message = "Excellent work.";
  else if (percent >= 50) message = "Good effort. A bit more practice will help.";

  return (
    <section className="card">
      <h1>
        {score} / {total}
      </h1>
      <p className="summary">
        {percent}% correct. {message}
      </p>

      <h2 className="breakdown-title">Breakdown</h2>
      <ul className="breakdown">
        {questions.map((q, i) => {
          const choice = answers[i];
          const status =
            choice === null ? "timeout" : choice === q.answer ? "right" : "wrong";
          const label = { right: "Correct", wrong: "Wrong", timeout: "Timed out" }[status];

          return (
            <li key={i} className={`result ${status}`}>
              <p className="result-question">{q.question}</p>
              <p>
                <strong>{label}.</strong>{" "}
                {status === "right"
                  ? q.options[q.answer]
                  : `${
                      choice === null ? "No answer" : `You chose ${q.options[choice]}`
                    }. Correct answer: ${q.options[q.answer]}`}
              </p>
            </li>
          );
        })}
      </ul>

      <button className="btn-primary" onClick={onRestart}>
        Play again
      </button>
    </section>
  );
}
