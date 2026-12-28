// The problem: Person changed a variable outside itself while rendering,
// so the number depended on how many times React had called it.
function Person({ name, place }) {
  return (
    <p>
      {place}. {name}
    </p>
  );
}

function Queue() {
  return (
    <>
      <Person name="Ana" place={1} />
      <Person name="Ben" place={2} />
      <Person name="Cy" place={3} />
    </>
  );
}

export default Queue;
