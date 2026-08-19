import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  // Lesson 13 — Assignment 4: Triple Increment
  // All three calls read `count` from this render's snapshot — none of
  // them see each other's queued update, so all three compute the same
  // "count + 1" result. React applies that one distinct value once.
  const tripleIncrement = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
      <button onClick={tripleIncrement}>Triple Increment</button>
    </div>
  );
}
