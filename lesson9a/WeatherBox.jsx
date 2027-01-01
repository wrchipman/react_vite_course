// A capital letter, so React calls the function instead of making a <today> tag
function Today() {
  return <p>Rain by noon</p>;
}

// Declared at the top level, so it is the same function on every render
function Advice() {
  return <p>Take a coat</p>;
}

// Exported by default, so another file can import it without braces
export default function WeatherBox() {
  return (
    <div>
      <Today />
      <Advice />
    </div>
  );
}
