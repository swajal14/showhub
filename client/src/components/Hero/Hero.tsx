import "./Hero.css";
import SearchBar from "../SearchBar/SearchBar";

interface HeroProps {
  onSearch: (movie: string) => void;
}

function Hero({ onSearch }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">🎬 Welcome to ShowHub</p>

        <h1>
          Find the <span>Best Movie Ticket Prices</span>
        </h1>

        <p className="hero-description">
          Compare ticket prices across multiple booking platforms and
          choose the best deal before you book.
        </p>

        <SearchBar onSearch={onSearch} />

        <p className="hero-trending">
          🔥 Trending: Superman • F1 • Jurassic World • Fantastic Four
        </p>
      </div>
    </section>
  );
}

export default Hero;