function MovieList({ movies }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
      {movies.map((movie) => (
        <div key={movie.id} style={{
          border: '1px solid #ccc',
          padding: '10px',
          width: '200px',
          borderRadius: '8px',
          backgroundColor: '#f9f9f9'
        }}>
          <img src={movie.poster} alt={movie.title} style={{ width: '100%', borderRadius: '6px' }} />
          <h3>{movie.title}</h3>
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p><strong>Rating:</strong> {movie.rating}/10</p>
        </div>
      ))}
    </div>
  );
}

export default MovieList;
