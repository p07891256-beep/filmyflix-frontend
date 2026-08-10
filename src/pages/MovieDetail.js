import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactPlayer from 'react-player';
import api from '../api/axios';
import MovieRow from '../components/MovieRow';

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [message, setMessage] = useState('');

  const profileId = localStorage.getItem('profileId');

  useEffect(() => {
    api.get(`/movies/${id}`).then((res) => setMovie(res.data));
    api.get(`/movies/${id}/recommendations`).then((res) => setSimilar(res.data));
  }, [id]);

  const addToWatchlist = async () => {
    if (!profileId) {
      setMessage('Please select a profile first.');
      return;
    }
    try {
      await api.post('/watchlist', null, { params: { profileId, movieId: id } });
      setMessage('Added to your watchlist!');
    } catch (err) {
      setMessage('Failed to add to watchlist.');
    }
  };

  const submitReview = async (rating) => {
    if (!profileId) {
      setMessage('Please select a profile first.');
      return;
    }
    try {
      await api.post('/reviews', null, { params: { profileId, movieId: id, rating } });
      setMessage(rating >= 4 ? 'You liked this movie!' : 'You disliked this movie.');
    } catch (err) {
      setMessage('Failed to submit review.');
    }
  };

  if (!movie) return <p style={{ color: '#fff', padding: '40px' }}>Loading...</p>;

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '40px' }}>
      <h1>{movie.title}</h1>
      <p>{movie.genre} · {movie.releaseYear} · ⭐ {movie.rating}</p>
      <p style={{ maxWidth: '600px' }}>{movie.description}</p>

      <div style={{ display: 'flex', gap: '10px', margin: '20px 0' }}>
        <button onClick={addToWatchlist} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          + Add to Watchlist
        </button>
        <button onClick={() => submitReview(5)} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          👍 Like
        </button>
        <button onClick={() => submitReview(1)} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          👎 Dislike
        </button>
      </div>

      {message && <p style={{ color: '#0f0' }}>{message}</p>}

      {movie.trailerUrl && (
        <div style={{ margin: '20px 0' }}>
          <ReactPlayer url={movie.trailerUrl} controls width="640px" height="360px" />
        </div>
      )}

      <MovieRow title="More Like This" movies={similar} />
    </div>
  );
}