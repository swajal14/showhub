import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import MovieList from "./components/MovieList/MovieList";
import { getPopularMovies, searchMovies } from "./services/tmdb";

function App() {
  const [movies, setMovies] = useState([]);

  const handleSearch = async (query: string) => {
    if (query.trim() === "") {
      const data = await getPopularMovies();
      setMovies(data);
      return;
    }

    const data = await searchMovies(query);
    setMovies(data);
  };

  useEffect(() => {
    async function fetchMovies() {
      const data = await getPopularMovies();
      setMovies(data);
    }

    fetchMovies();
  }, []);

  return (
    <>
      <Navbar />
      <Hero onSearch={handleSearch} />
      <MovieList movies={movies} />
    </>
  );
}

export default App;