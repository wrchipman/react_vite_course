function GarageDoor() {
  const handleOpen = () => console.log("Opening the garage door");
  const handleClose = () => console.log("Closing the garage door");

  return (
    <div>
      <button onClick={handleOpen}>Open</button>
      <button onClick={handleClose}>Close</button>
    </div>
  );
}

export default GarageDoor;
