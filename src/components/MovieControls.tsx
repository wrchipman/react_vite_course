import type { SortOption, WatchlistFilter } from "../types";

interface MovieControlsProps {
  filter: WatchlistFilter;
  onFilterChange: (filter: WatchlistFilter) => void;
  sortBy: SortOption;
  onSortChange: (sortBy: SortOption) => void;
  onMarkAll: (watched: boolean) => void;
  search: string;
  onSearchChange: (search: string) => void;
}

function MovieControls({
  filter,
  onFilterChange,
  sortBy,
  onSortChange,
  onMarkAll,
  search,
  onSearchChange,
}: MovieControlsProps) {
  return (
    <div>
      <label>
        Search titles
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </label>
      {search !== "" && (
        <button onClick={() => onSearchChange("")}>Clear search</button>
      )}
      <label>
        Show
        <select
          value={filter}
          onChange={(e) => onFilterChange(e.target.value as WatchlistFilter)}
        >
          <option value="all">All</option>
          <option value="watched">Watched</option>
          <option value="unwatched">Unwatched</option>
        </select>
      </label>
      <label>
        Sort by
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
        >
          <option value="added">Order added</option>
          <option value="title">Title, A to Z</option>
          <option value="rating-high">Rating, high to low</option>
          <option value="rating-low">Rating, low to high</option>
        </select>
      </label>
      <button onClick={() => onMarkAll(true)}>Mark all watched</button>
      <button onClick={() => onMarkAll(false)}>Mark all unwatched</button>
    </div>
  );
}

export default MovieControls;
