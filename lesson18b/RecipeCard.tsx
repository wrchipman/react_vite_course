import type { ReactNode } from "react";

interface CardProps {
  title: string;
  footer?: string;
  children: ReactNode;
}

function Card({ title, footer, children }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
      {footer && <small>{footer}</small>}
    </section>
  );
}

export default function RecipeCard() {
  return (
    <div>
      <Card title="Pancakes" footer="Serves 2">
        <ul>
          <li>Flour</li>
          <li>Milk</li>
        </ul>
      </Card>
      <Card title="Toast">Bread, then butter.</Card>
    </div>
  );
}
