import { useState } from "react";
import { BrowserRouter, Link, Route, Routes, useNavigate, useParams } from "react-router";

const trails = [
  { id: 1, name: "Ridge", km: 8, difficulty: "Hard" },
  { id: 2, name: "Creek", km: 3, difficulty: "Easy" },
  { id: 3, name: "Lookout", km: 5, difficulty: "Medium" },
  { id: 4, name: "Marsh", km: 2, difficulty: "Easy" },
];

function TrailPage({ onWalked }: { onWalked: (id: number) => void }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const trail = trails.find((item) => item.id === Number(id));
  if (!trail) return <p>No such trail</p>;

  const walk = () => {
    onWalked(trail.id);
    navigate("/");
  };

  return (
    <>
      <h2>{trail.name}</h2>
      <p>
        {trail.km} km, {trail.difficulty}
      </p>
      <button onClick={walk}>I walked this</button>
    </>
  );
}

export default function TrailGuide() {
  const [walked, setWalked] = useState<number[]>([]);

  const list = (
    <ul>
      {trails.map((trail) => (
        <li key={trail.id}>
          <Link to={`/trails/${trail.id}`}>{trail.name}</Link>
          {walked.includes(trail.id) && " (walked)"}
        </li>
      ))}
    </ul>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={list} />
        <Route
          path="/trails/:id"
          element={<TrailPage onWalked={(id) => setWalked((w) => [...w, id])} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
