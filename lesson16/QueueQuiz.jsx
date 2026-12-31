import { useState } from "react";

function QueueQuiz() {
  const [n, setN] = useState(3);

  // 3 * 2 = 6, then 7
  const first = () => {
    setN((x) => x * 2);
    setN((x) => x + 1);
  };
  // 3 + 4 = 7, then 14
  const second = () => {
    setN(n + 4);
    setN((x) => x * 2);
  };
  // 13, replaced by 4, then 20
  const third = () => {
    setN((x) => x + 10);
    setN(n + 1);
    setN((x) => x * 5);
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

export default QueueQuiz;
