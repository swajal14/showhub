import "./MovieList.css";
import MovieCard from "../MovieCard/MovieCard";

interface MovieListProps {
  searchTerm: string;
}

function MovieList({ searchTerm }: MovieListProps) {
  const movies = [
    "Interstellar",
    "Inception",
    "Avengers",
    "Batman",
  ];

  const filteredMovies = movies.filter((movie) =>
    movie.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="movie-list">
      <h2>Popular Movies</h2>

      {filteredMovies.length > 0 ? (
        filteredMovies.map((movie) => (
          <MovieCard key={movie} title={movie} />
        ))
      ) : (
        <p>🎬 No movies found.</p>
      )}
    </section>
  );
}

export default MovieList;