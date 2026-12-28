import { useState } from "react";

function TipJar() {
  const [tips, setTips] = useState(0);

  return (
    <div>
      <p>Tips: ${tips}</p>
      <button onClick={() => setTips(tips + 1)}>Add 1</button>
      <button onClick={() => setTips(tips + 5)}>Add 5</button>
      <button onClick={() => setTips(0)}>Empty</button>
    </div>
  );
}

export default TipJar;
