import "./MovieCard.css";

interface MovieCardProps {
  title: string;
}

function MovieCard({ title }: MovieCardProps) {
  return (
    <div className="movie-card">
      <h3>{title}</h3>
      <p>⭐ Rating: Coming Soon</p>
      <p>📅 Release: Coming Soon</p>

      <button>View Details</button>
    </div>
  );
}

export default MovieCard;