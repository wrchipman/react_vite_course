// Lesson 9 — Standalone Practice: Reusable Card Component with children
// Reference only — never imported into the actual Watchlist app.

function Card({ title, children }) {
  return (
    <div className="demo-card">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

function DemoBadge({ watched }) {
  return (
    <span className={watched ? "badge-watched" : "badge-unwatched"}>
      {watched ? "Watched" : "Unwatched"}
    </span>
  );
}

export default function CardDemo() {
  return (
    <div>
      <Card title="Paragraph Example">
        <p>This card wraps a single paragraph of text.</p>
      </Card>

      <Card title="List Example">
        <ul>
          <li>First item</li>
          <li>Second item</li>
          <li>Third item</li>
        </ul>
      </Card>

      <Card title="Nested Component Example">
        <DemoBadge watched={true} />
      </Card>
    </div>
  );
}
