import { useState } from "react";

const startPlants = [
  { id: 1, name: "Fern", waterings: 0, needsSun: false },
  { id: 2, name: "Aloe", waterings: 0, needsSun: true },
  { id: 3, name: "Basil", waterings: 0, needsSun: true },
];

function PlantShelf() {
  const [plants, setPlants] = useState(startPlants);

  const water = (id) =>
    setPlants(
      plants.map((p) =>
        p.id === id ? { ...p, waterings: p.waterings + 1 } : p,
      ),
    );
  const setSun = (id, needsSun) =>
    setPlants(plants.map((p) => (p.id === id ? { ...p, needsSun } : p)));

  const total = plants.reduce((sum, p) => sum + p.waterings, 0);

  return (
    <div>
      <ul>
        {plants.map((p) => (
          <li key={p.id}>
            {p.name}: {p.waterings}
            <button onClick={() => water(p.id)}>Water</button>
            <label>
              <input
                type="checkbox"
                checked={p.needsSun}
                onChange={(e) => setSun(p.id, e.target.checked)}
              />
              Needs sun
            </label>
          </li>
        ))}
      </ul>
      <p>Total waterings: {total}</p>
    </div>
  );
}

export default PlantShelf;
