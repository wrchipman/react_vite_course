const movies = [
  { id: 1, title: "Arrival", year: 2016, watched: true },
  { id: 2, title: "Dune", year: 2021, watched: false },
  { id: 3, title: "Parasite", year: 2019, watched: true },
];

function App() {
  return (
    <div className="app">
      <h1>My Watchlist</h1>
      <ul className="movie-list">
        {movies.map((movie) => (
          <li key={movie.id} className="movie-card">
            <h2>{movie.title}</h2>
            <>
              <span>{movie.year}</span>
              <span
                className={movie.watched ? "badge-watched" : "badge-unwatched"}
              >
                {movie.watched ? "Watched" : "Unwatched"}
              </span>
            </>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
