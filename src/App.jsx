import { useState } from "react";
import questions from "./data/questions.js";
import StartScreen from "./components/StartScreen.jsx";
import Question from "./components/Question.jsx";
import Results from "./components/Results.jsx";

const TIME_LIMIT = 15; // seconds per question
const ROUND_SIZE = 10;

export default function App() {
  const [screen, setScreen] = useState("start"); // "start" | "quiz" | "result"
  const [current, setCurrent] = useState(0); // index of the current question
  // answers[i] is the option index chosen for question i,
  // or null if the time ran out. Its length tells us how many are answered.
  const [answers, setAnswers] = useState([]);
  const [category, setCategory] = useState("All");
  const [round, setRound] = useState(0);
  const [activeQuestions, setActiveQuestions] = useState(questions);

  // Derived values: calculated from state, never stored separately.
  const score = answers.filter(
    (choice, i) => choice === activeQuestions[i].answer
  ).length;
  const isAnswered = answers.length > current;

  function startQuiz() {
    const categoryQuestions =
      category === "All"
        ? [...questions]
        : questions.filter((item) => item.category === category);
    const setSize = category === "All"
      ? Math.min(ROUND_SIZE, categoryQuestions.length)
      : categoryQuestions.length;
    const start = (round * setSize) % categoryQuestions.length;
    const cycled = categoryQuestions.map((_, index) =>
      categoryQuestions[(start + index) % categoryQuestions.length]
    );

    setActiveQuestions(cycled.slice(0, setSize));
    setAnswers([]);
    setCurrent(0);
    setRound((round + 1) % 10);
    setScreen("quiz");
  }

  function handleAnswer(choice) {
    if (isAnswered) return; // ignore double clicks
    setAnswers([...answers, choice]);
  }

  function handleNext() {
    if (current + 1 < activeQuestions.length) {
      setCurrent(current + 1);
    } else {
      setScreen("result");
    }
  }

  return (
    <main className="app">
      {screen === "start" && (
        <StartScreen
          total={
            category === "All"
              ? Math.min(ROUND_SIZE, questions.length)
              : questions.filter((item) => item.category === category).length
          }
          timeLimit={TIME_LIMIT}
          onStart={startQuiz}
          category={category}
          onCategoryChange={setCategory}
          questionCount={
            category === "All"
              ? Math.min(ROUND_SIZE, questions.length)
              : questions.filter((item) => item.category === category).length
          }
          categories={[
            "All",
            ...new Set(questions.map((item) => item.category)),
          ]}
        />
      )}

      {screen === "quiz" && (
        <>
          <header className="quiz-header">
            <p>
              Question {current + 1} of {activeQuestions.length}
            </p>
            <p className="score">
              Score: {score}/{answers.length}
            </p>
          </header>

          <progress
            className="progress"
            value={current + (isAnswered ? 1 : 0)}
            max={activeQuestions.length}
            aria-label="Quiz progress"
          />

          {/* key={current} makes React create a fresh Question for each
              question, which resets its timer automatically. */}
          <Question
            key={current}
            data={activeQuestions[current]}
            selected={isAnswered ? answers[current] : undefined}
            timeLimit={TIME_LIMIT}
            onAnswer={handleAnswer}
            onNext={handleNext}
            isLast={current + 1 === activeQuestions.length}
          />
        </>
      )}

      {screen === "result" && (
        <Results
          questions={activeQuestions}
          answers={answers}
          score={score}
          onRestart={startQuiz}
        />
      )}
    </main>
  );
}
