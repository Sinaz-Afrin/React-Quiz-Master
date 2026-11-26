export default function StartScreen({
  total,
  timeLimit,
  onStart,
  category,
  onCategoryChange,
  questionCount,
  categories,
}) {
  return (
    <section className="card start">
      <h1>Quiz Master</h1>
      <p>
        Choose a topic and answer {questionCount} questions. You get{" "}
        {timeLimit} seconds for each one, with question sets cycled on every
        round.
      </p>
      <label className="category-picker" htmlFor="category">
        Topic
        <select
          id="category"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          {categories.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </label>
      <p className="question-count">{total} questions in this set</p>
      <button className="btn-primary" onClick={onStart}>
        Start quiz
      </button>
    </section>
  );
}
