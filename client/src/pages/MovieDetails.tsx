function MovieDetails() {
  return (
    <div style={{ color: "white", padding: "40px" }}>
      <h1>Movie Details</h1>

      <h2>Interstellar</h2>

      <hr />

      <h3>Compare Ticket Prices</h3>

      <div>
        <p>🟢 BookMyShow - ₹220</p>
        <p>🟡 Paytm Movies - ₹210</p>
        <p>🔵 PVR Cinemas - ₹240</p>
        <p>🔴 INOX - ₹250</p>
      </div>

      <button>Book Cheapest Ticket</button>
    </div>
  );
}

export default MovieDetails;