import { useState } from "react";

interface Ticket {
  holder: string;
  seat: number;
}

function isTicket(value: unknown): value is Ticket {
  return (
    typeof value === "object" &&
    value !== null &&
    "holder" in value &&
    typeof value.holder === "string" &&
    "seat" in value &&
    typeof value.seat === "number"
  );
}

function readTicket(text: string): Ticket | null {
  try {
    const data: unknown = JSON.parse(text);
    return isTicket(data) ? data : null;
  } catch {
    return null;
  }
}

export default function TicketGate() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const check = () => {
    const ticket = readTicket(text);
    setResult(
      ticket === null ? "Not a ticket" : `${ticket.holder}, seat ${ticket.seat}`,
    );
  };

  return (
    <div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={check}>Check</button>
      <p>{result}</p>
    </div>
  );
}
