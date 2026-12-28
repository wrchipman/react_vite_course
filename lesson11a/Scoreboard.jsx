// The plain variable did not tell React to render again, so the button never changed.
// It also would have started over at 0 on the next render; state fixes both problems.
import { useState } from "react";

function Scoreboard() {
  const [points, setPoints] = useState(0);

  const score = () => {
    setPoints(points + 2);
  };

  return <button onClick={score}>Points: {points}</button>;
}

export default Scoreboard;
