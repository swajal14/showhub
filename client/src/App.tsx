import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import MovieList from "./components/MovieList/MovieList";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Navbar />

      <Hero onSearch={setSearchTerm} />

      <MovieList searchTerm={searchTerm} />
    </>
  );
}

export default App;