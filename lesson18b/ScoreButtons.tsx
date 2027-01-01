interface PointsButtonProps {
  label: string;
  points: number;
  onScore: (points: number) => void;
}

function PointsButton({ label, points, onScore }: PointsButtonProps) {
  return <button onClick={() => onScore(points)}>{label}</button>;
}

export default function ScoreButtons() {
  const addPoints = (points: number) => {
    console.log(`Added ${points}`);
  };

  return (
    <div>
      <PointsButton label="Goal" points={3} onScore={addPoints} />
      <PointsButton label="Assist" points={1} onScore={addPoints} />
    </div>
  );
}
