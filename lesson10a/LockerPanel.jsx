function LockerPanel() {
  const handleUnlock = (number) => console.log(`Locker ${number} open`);
  const handleHelp = () => console.log("Help is coming");

  return (
    <div>
      {/* Was called during render; the arrow waits for the click. */}
      <button onClick={() => handleUnlock(12)}>Locker 12</button>
      {/* onclick was misspelled; React's attribute is onClick. */}
      <button onClick={handleHelp}>Help</button>
      {/* The bare name received the event instead of a number. */}
      <button onClick={() => handleUnlock(14)}>Locker 14</button>
    </div>
  );
}

export default LockerPanel;
