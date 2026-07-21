import "./MovieList.css";
import MovieCard from "../MovieCard/MovieCard";


interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
  release_date: string;
}

interface MovieListProps {
  movies: Movie[];
}

function MovieList({ movies }: MovieListProps) {
  return (
    <section className="movie-list">
      <h2>Popular Movies</h2>

      {movies.length > 0 ? (
        movies.map((movie) => (
          <MovieCard
            key={movie.id}
            title={movie.title}
            poster={movie.poster_path}
            rating={movie.vote_average}
            releaseDate={movie.release_date}
          />
        ))
      ) : (
        <p>Loading movies...</p>
      )}
    </section>
  );
}

export default MovieList;