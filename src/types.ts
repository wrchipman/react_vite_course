export interface Movie {
  id: number;
  title: string;
  year: number;
  watched: boolean;
  rating: number;
  genre?: string;
  notes?: string;
}

export interface NewMovie {
  title: string;
  year: number;
  genre: string;
  notes: string;
  watched: boolean;
}

export type WatchlistFilter = "all" | "watched" | "unwatched";

export type LoadStatus = "loading" | "ready" | "failed";

export type SortOption = "added" | "title" | "rating-high" | "rating-low";
