const FLOORS = ["Lobby", "Gym", "Roof"];

function Elevator() {
  const handleFloor = (floor) => console.log(`Going to ${floor}`);

  return (
    <div>
      {FLOORS.map((floor) => (
        <button key={floor} onClick={() => handleFloor(floor)}>
          {floor}
        </button>
      ))}
    </div>
  );
}

export default Elevator;
