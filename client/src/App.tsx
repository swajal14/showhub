import { useEffect } from "react";
import { getPopularMovies } from "./services/tmdb";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import SearchBar from "./components/SearchBar/SearchBar";

function App() {
  useEffect(() => {
    async function fetchMovies() {
      const movies = await getPopularMovies();
      console.log(movies);
    }

    fetchMovies();

    
  }, []);

  return (
    <>
      <Navbar />
      <Hero onSearch={() => {}} />
      <SearchBar onSearch={() => {}} />
    </>
  );
}

export default App;