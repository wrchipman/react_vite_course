import { useState } from "react";

function Player() {
  const [player, setPlayer] = useState({
    name: "Kai", score: 0, badge: { color: "blue", level: 1 },
  });

  // Fault: the score never moved, because the same object was passed back.
  const addPoint = () => setPlayer({ ...player, score: player.score + 1 });
  // Fault: the score and badge vanished, because nothing was copied.
  const rename = () => setPlayer({ ...player, name: "Noor" });
  // Fault: the badge color vanished, because the inner object was replaced.
  const levelUp = () =>
    setPlayer({
      ...player,
      badge: { ...player.badge, level: player.badge.level + 1 },
    });

  return (
    <div>
      <p>
        {player.name} {player.score} {player.badge?.color}{" "}
        {player.badge?.level}
      </p>
      <button onClick={addPoint}>Point</button>
      <button onClick={rename}>Rename</button>
      <button onClick={levelUp}>Level up</button>
    </div>
  );
}

export default Player;
