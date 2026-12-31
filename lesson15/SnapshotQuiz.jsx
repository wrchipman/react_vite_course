import { useState } from "react";

function SnapshotQuiz() {
  const [n, setN] = useState(2);

  // From a fresh load: logs 2, screen shows 6.
  const first = () => {
    setN(n * 3);
    console.log(n);
  };
  // From a fresh load: screen shows 3. Both calls use n = 2 and the last wins.
  const second = () => {
    setN(n + 4);
    setN(n + 1);
  };
  // From a fresh load: screen shows 20 at once, logs 2 a second later.
  const third = () => {
    setN(20);
    setTimeout(() => console.log(n), 1000);
  };

  return (
    <div>
      <p>{n}</p>
      <button onClick={first}>First</button>
      <button onClick={second}>Second</button>
      <button onClick={third}>Third</button>
    </div>
  );
}

export default SnapshotQuiz;
