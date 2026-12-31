import { useState } from "react";

function ScoreCall() {
  const [score, setScore] = useState(0);
  const [news, setNews] = useState("");

  const goal = () => {
    // The timer read score from before the goal, so build the next value once.
    const nextScore = score + 1;
    setScore(nextScore);
    setTimeout(() => {
      setNews(`Goal! The score is now ${nextScore}.`);
    }, 1000);
  };

  return (
    <div>
      <button onClick={goal}>Goal</button>
      <p>Score: {score}</p>
      <p>{news}</p>
    </div>
  );
}

export default ScoreCall;
