import "./Hero.css";
import Button from "../Button/Button";

function Hero() {
  function handleSearch() {
    alert("Search feature coming soon! 🚀");
  }

  return (
    <section className="hero">
      <h1>Compare. Save. Watch.</h1>

      <p>
        Find and compare movie ticket prices
        across multiple booking platforms.
      </p>

      <Button
        text="Search Movies"
        variant="primary"
        onClick={handleSearch}
      />
    </section>
  );
}

export default Hero;