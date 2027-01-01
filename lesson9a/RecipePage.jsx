function RecipeTitle() {
  return <h1>Lentil Soup</h1>;
}

function Ingredients() {
  return (
    <ul>
      <li>Lentils</li>
      <li>Carrot</li>
      <li>Stock</li>
    </ul>
  );
}

function Steps() {
  return (
    <ol>
      <li>Chop the carrot</li>
      <li>Simmer everything</li>
      <li>Season and serve</li>
    </ol>
  );
}

export default function RecipePage() {
  return (
    <main>
      <RecipeTitle />
      <Ingredients />
      <Steps />
    </main>
  );
}
