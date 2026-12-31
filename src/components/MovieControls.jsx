function MovieControls({
  filter,
  onFilterChange,
  sortBy,
  onSortChange,
  onMarkAll,
}) {
  return (
    <div>
      <label>
        Show
        <select value={filter} onChange={(e) => onFilterChange(e.target.value)}>
          <option value="all">All</option>
          <option value="watched">Watched</option>
          <option value="unwatched">Unwatched</option>
        </select>
      </label>
      <label>
        Sort by
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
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
