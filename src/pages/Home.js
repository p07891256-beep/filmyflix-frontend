import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import MovieRow from '../components/MovieRow';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/movies')
      .then((res) => setMovies(res.data))
      .catch((err) => console.error('Failed to load movies', err))
      .finally(() => setLoading(false));
  }, []);

  // Group movies by genre for row display
  const genres = [...new Set(movies.map((m) => m.genre).filter(Boolean))];

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', paddingTop: '20px' }}>
      {loading && <p style={{ color: '#fff', padding: '40px' }}>Loading movies...</p>}
      {!loading && movies.length === 0 && (
        <p style={{ color: '#fff', padding: '40px' }}>
          No movies yet — sync some from the admin panel first.
        </p>
      )}
      {genres.map((genre) => (
        <MovieRow
          key={genre}
          title={genre}
          movies={movies.filter((m) => m.genre === genre)}
        />
      ))}
    </div>
  );
}
