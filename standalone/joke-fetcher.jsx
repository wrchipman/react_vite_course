// Lesson 17 — Standalone Practice: Random Joke Fetcher
// Reference only — never imported into the actual Watchlist app.

import { useState, useEffect } from "react";

export default function JokeFetcher() {
  const [joke, setJoke] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    const fetchJoke = async () => {
      setIsLoading(true);
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke",
      );
      const data = await response.json();

      if (!ignore) {
        setJoke(data);
        setIsLoading(false);
      }
    };

    fetchJoke();

    return () => {
      ignore = true;
    };
  }, [refreshCount]);

  if (isLoading) {
    return <p>Loading joke...</p>;
  }

  return (
    <div>
      <p>{joke.setup}</p>
      <p>{joke.punchline}</p>
      <button onClick={() => setRefreshCount((prev) => prev + 1)}>
        Refresh
      </button>
    </div>
  );
}
