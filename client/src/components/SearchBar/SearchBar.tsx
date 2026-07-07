import { useState } from "react";
import "./SearchBar.css";
import Button from "../Button/Button";

interface SearchBarProps {
  onSearch: (movie: string) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [movie, setMovie] = useState("");

  function handleSearch() {
    onSearch(movie);
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search movies..."
        value={movie}
        onChange={(e) => setMovie(e.target.value)}
      />

      <Button
        text="Search"
        variant="primary"
        onClick={handleSearch}
      />
    </div>
  );
}

export default SearchBar;