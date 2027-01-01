import type { Movie } from "./types";

interface OmdbMovie {
  imdbID: string;
  Title: string;
  Year: string;
  Genre: string;
}

function isOmdbMovie(value: unknown): value is OmdbMovie {
  return (
    typeof value === "object" &&
    value !== null &&
    "imdbID" in value &&
    typeof value.imdbID === "string" &&
    "Title" in value &&
    typeof value.Title === "string" &&
    "Year" in value &&
    typeof value.Year === "string" &&
    "Genre" in value &&
    typeof value.Genre === "string"
  );
}

export async function fetchMovie(title: string): Promise<Movie> {
  const key: string | undefined = import.meta.env.VITE_OMDB_API_KEY;
  if (!key) {
    throw new Error("VITE_OMDB_API_KEY is not set");
  }

  const url = `https://www.omdbapi.com/?apikey=${key}&t=${encodeURIComponent(title)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`OMDB answered ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!isOmdbMovie(data)) {
    throw new Error(`No movie found for ${title}`);
  }

  return {
    id: Number(data.imdbID.slice(2)),
    title: data.Title,
    year: parseInt(data.Year, 10),
    genre: data.Genre,
    watched: false,
    rating: 0,
  };
}
