# Quiz Master (State Hooks)

A timed multiple-choice quiz. Answer one question at a time against a countdown, see your score update live, and finish with a question-by-question breakdown.

**Tech:** React (useState, useEffect), JavaScript (ES6+), HTML5, CSS3, Vite.

## Run it

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Project structure

```
src/
  main.jsx                 Entry point
  App.jsx                  Quiz state: screen, current question, answers
  index.css                All styles
  data/questions.js        The question list (edit this to add your own)
  components/
    StartScreen.jsx        Intro and Start button
    Question.jsx           Countdown timer, options, feedback
    Results.jsx            Final score and breakdown
```

## How it works

- **State in App:** `screen`, `current` (question index) and `answers` (the choice for each question, or `null` on timeout).
- **Derived values:** `score` and `isAnswered` are calculated from `answers` on every render, so there is no extra state to keep in sync.
- **Timer:** `useEffect` in `Question.jsx` schedules a one-second `setTimeout` each time `timeLeft` changes, and cleans it up when the component updates or unmounts.
- **Resetting the timer:** `<Question key={current} />` gives each question a new `key`, so React rebuilds the component and the timer starts fresh.

## Features

- Multiple topics, including React, JavaScript, HTML/CSS, Web APIs, TypeScript, Git, algorithms, and general development
- Topic filtering on the start screen
- Timed rounds that cycle through the question bank
- A question-by-question answer breakdown at the end
