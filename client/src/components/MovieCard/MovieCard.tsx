import "./MovieCard.css";
import { useNavigate } from "react-router-dom";

interface MovieCardProps {
  id: number;
  title: string;
  poster: string;
  rating: number;
  releaseDate: string;
}

function MovieCard({
  id,
  title,
  poster,
  rating,
  releaseDate,
}: MovieCardProps) {
  const navigate = useNavigate();

  // Dummy prices (we'll replace these with real data later)
  const cheapestPrice = 220;
  const originalPrice = 300;
  const savings = originalPrice - cheapestPrice;

  return (
    <div className="movie-card">
      <img src={poster} alt={title} />

      <div className="movie-info">
        <h3>{title}</h3>

        <p>⭐ Rating: {rating.toFixed(1)}</p>

        <p>📅 Release: {releaseDate}</p>

        <div className="price-box">
          <h4>🔥 Cheapest Ticket</h4>

          <span className="price">₹{cheapestPrice}</span>

          <p className="save">💰 Save ₹{savings}</p>
        </div>

        <button
          className="compare-btn"
          onClick={() => navigate(`/movie/${id}`)}
        >
          Compare Prices →
        </button>
      </div>
    </div>
  );
}

export default MovieCard;