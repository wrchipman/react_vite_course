const players = [
  { id: "p1", name: "Noor", points: 0 },
  { id: "p2", name: "Eli", points: 12 },
];

export default function ScoreTable() {
  return (
    <ul>
      {/* Parentheses, not braces, so each item is returned */}
      {players.map((player) => (
        // The key is the player's id, not the position
        <li key={player.id}>
          {/* Ask a true or false question so 0 is not drawn */}
          {player.name} {player.points > 0 && "scored"}
        </li>
      ))}
    </ul>
  );
}
