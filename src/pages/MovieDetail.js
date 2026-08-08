import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactPlayer from 'react-player';
import api from '../api/axios';
import MovieRow from '../components/MovieRow';

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [similar, setSimilar] = useState([]);

  useEffect(() => {
    api.get(`/movies/${id}`).then((res) => setMovie(res.data));
    api.get(`/movies/${id}/recommendations`).then((res) => setSimilar(res.data));
  }, [id]);

  if (!movie) return <p style={{ color: '#fff', padding: '40px' }}>Loading...</p>;

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '40px' }}>
      <h1>{movie.title}</h1>
      <p>{movie.genre} · {movie.releaseYear} · ⭐ {movie.rating}</p>
      <p style={{ maxWidth: '600px' }}>{movie.description}</p>

      {movie.trailerUrl && (
        <div style={{ margin: '20px 0' }}>
          <ReactPlayer url={movie.trailerUrl} controls width="640px" height="360px" />
        </div>
      )}

      <MovieRow title="More Like This" movies={similar} />
    </div>
  );
}
