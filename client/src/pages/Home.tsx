import { useEffect, useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import MovieList from "../components/MovieList/MovieList";
import * as tmdb from "../services/tmdb";

function Home() {
  const [movies, setMovies] = useState([]);

  const handleSearch = async (query: string) => {
    if (query.trim() === "") {
      const data = await (tmdb as any).getPopularMovies();
      setMovies(data);
      return;
    }

    const data = await (tmdb as any).searchMovies(query);
    setMovies(data);
  };

  useEffect(() => {
    async function fetchMovies() {
      const data = await (tmdb as any).getPopularMovies();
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

export default Home;