import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

export default function Survey() {
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState<string[]>([]);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setComment(e.target.value);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent((list) => [...list, comment]);
    setComment("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea value={comment} onChange={handleChange} />
      <button>Send</button>
      <p>{sent.length} sent</p>
    </form>
  );
}
