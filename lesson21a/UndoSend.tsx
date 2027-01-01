import { useEffect, useRef, useState } from "react";

export default function UndoSend() {
  const [status, setStatus] = useState("Ready");
  const pending = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(pending.current);
  }, []);

  const send = () => {
    window.clearTimeout(pending.current);
    setStatus("Sending");
    pending.current = window.setTimeout(() => {
      pending.current = undefined;
      setStatus("Sent");
    }, 3000);
  };

  const undo = () => {
    if (pending.current === undefined) return;
    window.clearTimeout(pending.current);
    pending.current = undefined;
    setStatus("Not sent");
  };

  return (
    <div>
      <button onClick={send}>Send</button>
      <button onClick={undo}>Undo</button>
      <p>{status}</p>
    </div>
  );
}
