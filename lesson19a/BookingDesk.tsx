import { useState } from "react";

interface Booking {
  guest: string;
  nights: number;
}

export default function BookingDesk() {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [past, setPast] = useState<string[]>([]);

  const checkIn = () => setBooking({ guest: "Lee", nights: 2 });

  const checkOut = (current: Booking) => {
    setPast((list) => [...list, current.guest]);
    setBooking(null);
  };

  return (
    <div>
      {booking === null ? (
        <button onClick={checkIn}>Check in</button>
      ) : (
        <>
          <p>
            {booking.guest} for {booking.nights} nights
          </p>
          <button onClick={() => checkOut(booking)}>Check out</button>
        </>
      )}
      <p>Past guests: {past.length}</p>
    </div>
  );
}
