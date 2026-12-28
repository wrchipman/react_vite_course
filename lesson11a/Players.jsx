import { useState } from "react";

function Player({ name }) {
  const [score, setScore] = useState(0);

  return (
    <div>
      <p>
        {name}: {score}
      </p>
      <button onClick={() => setScore(score + 1)}>Add point</button>
      <button onClick={() => setScore(0)}>Reset</button>
    </div>
  );
}

function Players() {
  return (
    <>
      <Player name="Ana" />
      <Player name="Ben" />
    </>
  );
}

export default Players;
