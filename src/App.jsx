import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MovieList from "./MovieList";

function App() {
  const movies = [
    {
      id: 1,
      title: "Inception",
      genre: "Sci-Fi",
      rating: 8.8,
      poster: "https://m.media-amazon.com/images/I/91G0gTLz6GL._UF1000,1000_QL80_.jpg"
    },
    {
      id: 2,
      title: "The Dark Knight",
      genre: "Action",
      rating: 9.0,
      poster: "https://m.media-amazon.com/images/S/pv-target-images/e9a43e647b2ca70e75a3c0af046c4dfdcd712380889779cbdc2c57d94ab63902.jpg"
    },
    {
      id: 3,
      title: "Interstellar",
      genre: "Adventure",
      rating: 8.6,
      poster: "https://www.hauweele.net/~gawen/blog/wp-content/uploads/2014/11/interstellar.jpg"
    }
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>🎥 Movie Recommendations</h1>
      <MovieList movies={movies} />
    </div>
  );
}

export default App;

