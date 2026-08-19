import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  const tripleIncrement = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  // Lesson 14 — Assignment 3: Add 3
  // Functional form this time — each call receives the true pending value
  // from the previous queued call, so these three genuinely chain: +1, +1, +1.
  const addThree = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
      <button onClick={tripleIncrement}>Triple Increment</button>
      <button onClick={addThree}>Add 3</button>
    </div>
  );
}
