import { useEffect, useRef, useState } from "react";

export default function RowingTimer() {
  const [seconds, setSeconds] = useState(0);
  const timerId = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearInterval(timerId.current);
  }, []);

  const stop = () => window.clearInterval(timerId.current);

  const start = () => {
    stop();
    timerId.current = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
  };

  const reset = () => {
    stop();
    setSeconds(0);
  };

  return (
    <div>
      <p>{seconds} seconds</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
