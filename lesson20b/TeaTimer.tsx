import { useEffect, useState } from "react";

export default function TeaTimer() {
  const [left, setLeft] = useState(30);
  const [running, setRunning] = useState(false);
  const ticking = running && left > 0;

  useEffect(() => {
    if (!ticking) return;
    const id = setInterval(() => setLeft((n) => n - 1), 1000);
    return () => clearInterval(id);
  }, [ticking]);

  const reset = () => {
    setRunning(false);
    setLeft(30);
  };

  return (
    <div>
      <p>{left > 0 ? left : "Ready"}</p>
      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
