export default function BusStop() {
  // The parenthesis is on the return line, so the markup is returned
  return (
    // A Fragment gives the two elements one root
    <>
      <h2>Stop 42</h2>
      {/* class is written className in JSX */}
      <p className="route">Routes 3 and 9</p>
    </>
  );
}
