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
