import React from 'react';
import MovieCard from './MovieCard';

export default function MovieRow({ title, movies }) {
  if (!movies || movies.length === 0) return null;

  return (
    <div style={{ margin: '24px 0', padding: '0 40px' }}>
      <h3 style={{ color: '#fff', marginBottom: '10px' }}>{title}</h3>
      <div style={{ display: 'flex', overflowX: 'auto', paddingBottom: '10px' }}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
