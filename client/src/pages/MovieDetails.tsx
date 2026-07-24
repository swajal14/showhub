import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import * as tmdb from "../services/tmdb";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    async function fetchMovie() {
      if (!id) return;

      const data = await tmdb.getMovieDetails(id);
      setMovie(data);
    }

    fetchMovie();
  }, [id]);

  if (!movie) {
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "100px" }}>
        Loading...
      </h2>
    );
  }

  return (
    <div
      style={{
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        style={{
          width: "250px",
          borderRadius: "15px",
        }}
      />

      <h1>{movie.title}</h1>

      <p>⭐ {movie.vote_average}</p>

      <p>📅 {movie.release_date}</p>

      <p style={{ maxWidth: "700px", lineHeight: "1.8" }}>
        {movie.overview}
      </p>

      <hr style={{ margin: "30px 0" }} />

      <h2>🎟 Ticket Price Comparison</h2>

      <table
        style={{
          width: "450px",
          fontSize: "20px",
        }}
      >
        <tbody>
          <tr>
            <td>BookMyShow</td>
            <td>₹250</td>
          </tr>

          <tr>
            <td>Paytm Movies</td>
            <td style={{ color: "#22c55e" }}>
              ₹220 ⭐ Cheapest
            </td>
          </tr>

          <tr>
            <td>PVR</td>
            <td>₹240</td>
          </tr>

          <tr>
            <td>INOX</td>
            <td>₹260</td>
          </tr>
        </tbody>
      </table>

      <br />

      <button
        style={{
          padding: "15px 30px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        Book Cheapest Ticket
      </button>
    </div>
  );
}

export default MovieDetails;