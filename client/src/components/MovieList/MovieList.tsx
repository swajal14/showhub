import "./MovieList.css";

function MovieList() {
  const movies: string[] = [];

  return (
    <section className="movie-list">
      <h2>Popular Movies</h2>

      {movies.length > 0 ? (
        movies.map((movie) => (
          <div className="movie-card" key={movie}>
            {movie}
          </div>
        ))
      ) : (
        <p>No movies found.</p>
      )}
    </section>
  );
}

export default MovieList;