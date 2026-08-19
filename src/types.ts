export interface Movie {
  id: string | number;
  title: string;
  year?: string;
  poster?: string;
  watched: boolean;
  rating: number;
  genre?: string;
  notes?: string;
}

export type NewMovieFormData = {
  title: string;
  genre: string;
  watched: boolean;
  notes: string;
};

export type WatchlistFilter = "all" | "watched" | "unwatched";

// The raw shape OMDB actually returns. response.json() gives back
// Promise<any> by default — this interface plus the type guard below is
// what eliminates that implicit any at the fetch boundary.
export interface OmdbApiResponse {
  Title: string;
  Year: string;
  Poster: string;
  imdbID: string;
  Response: "True" | "False";
  Error?: string;
}

export function isOmdbApiResponse(data: unknown): data is OmdbApiResponse {
  return (
    typeof data === "object" &&
    data !== null &&
    "Title" in data &&
    "imdbID" in data &&
    "Response" in data
  );
}
