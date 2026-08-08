import React from 'react';
import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none', color: '#fff' }}>
      <div style={{ minWidth: '160px', margin: '0 8px', cursor: 'pointer' }}>
        <img
          src={movie.posterUrl || 'https://via.placeholder.com/160x240?text=No+Poster'}
          alt={movie.title}
          style={{ width: '160px', height: '240px', objectFit: 'cover', borderRadius: '4px' }}
        />
        <p style={{ fontSize: '14px', marginTop: '6px' }}>{movie.title}</p>
      </div>
    </Link>
  );
}
