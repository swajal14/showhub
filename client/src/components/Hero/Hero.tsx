import "./Hero.css";
import SearchBar from "../SearchBar/SearchBar";

interface HeroProps {
  onSearch: (movie: string) => void;
}

function Hero({ onSearch }: HeroProps) {
  return (
    <section className="hero">
      <h1>Compare. Save. Watch.</h1>

      <p>
        Find and compare movie ticket prices across multiple booking platforms.
      </p>

      <SearchBar onSearch={onSearch} />
    </section>
  );
}

export default Hero;