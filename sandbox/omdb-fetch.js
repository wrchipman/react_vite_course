// Lesson 5 — Assignments 1 & 2: Fetch a Movie with async/await + Error Handling
// Run with: node --env-file=.env sandbox/omdb-fetch.js

const API_KEY = process.env.OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

const fetchMovie = async (title) => {
  try {
    const url = `${BASE_URL}?apikey=${API_KEY}&t=${encodeURIComponent(title)}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "False") {
      // OMDB signals "not found" with a 200 status, not a fetch rejection —
      // this has to be checked manually rather than relying on try/catch alone.
      throw new Error(data.Error);
    }

    console.log(`Title: ${data.Title}`);
    console.log(`Year: ${data.Year}`);
    console.log(`Poster: ${data.Poster}`);
  } catch (error) {
    console.log(
      "Sorry, we couldn't find that movie. Please try a different title." +
        error,
    );
  }
};

// Verify with real titles
fetchMovie("Interstellar");
fetchMovie("Arrival");

// Verify the friendly error path with a title that doesn't exist
fetchMovie("XYZ_NOTREAL_999");
