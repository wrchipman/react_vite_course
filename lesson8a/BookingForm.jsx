export default function BookingForm() {
  return (
    <div className="booking">
      <label htmlFor="swimmer">Swimmer</label>
      <input id="swimmer" maxLength={30} />
      <br />
      <button aria-label="Book a lane">Book</button>
    </div>
  );
}
