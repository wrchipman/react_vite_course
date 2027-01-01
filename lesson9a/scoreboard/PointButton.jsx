import { useState } from "react";

function PointButton() {
  const [points, setPoints] = useState(0);
  return <button onClick={() => setPoints(points + 1)}>{points}</button>;
}

export default PointButton;
