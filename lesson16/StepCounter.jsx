import { useState } from "react";

function StepCounter() {
  const [steps, setSteps] = useState(0);

  const addStep = () => {
    setSteps((s) => s + 1);
  };

  const walk = () => {
    addStep();
    addStep();
    addStep();
  };

  const freshStart = () => {
    setSteps(0);
    addStep();
  };

  const sync = () => {
    setTimeout(addStep, 2000);
  };

  return (
    <div>
      <p>Steps: {steps}</p>
      <button onClick={walk}>Walk</button>
      <button onClick={freshStart}>Fresh start</button>
      <button onClick={sync}>Sync</button>
    </div>
  );
}

export default StepCounter;
