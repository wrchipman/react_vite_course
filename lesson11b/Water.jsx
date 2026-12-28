import { useState } from "react";

function AddGlass({ onAdd }) {
  return <button onClick={onAdd}>Add glass</button>;
}

function GlassCount({ total }) {
  return <p>Glasses: {total}</p>;
}

function Water() {
  const [drinks, setDrinks] = useState([]);

  const handleAdd = () => {
    setDrinks([...drinks, "glass"]);
  };

  return (
    <>
      <AddGlass onAdd={handleAdd} />
      <GlassCount total={drinks.length} />
    </>
  );
}

export default Water;
