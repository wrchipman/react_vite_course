import { useState } from "react";

export default function CupCounter() {
  const [cups, setCups] = useState(0);

  return (
    <div>
      <p>Cups today: {cups}</p>
      <button onClick={() => setCups((n) => n + 1)}>Drink</button>
    </div>
  );
}
