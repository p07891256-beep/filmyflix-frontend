import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import MovieCard from '../components/MovieCard';

// NOTE: assumes a profileId is stored after profile selection.
// For a simple version, hardcode/pass profileId from context or localStorage.
export default function Watchlist() {
  const [items, setItems] = useState([]);
  const profileId = localStorage.getItem('profileId');

  useEffect(() => {
    if (!profileId) return;
    api.get('/watchlist', { params: { profileId } })
      .then((res) => setItems(res.data));
  }, [profileId]);

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '40px' }}>
      <h2>My List</h2>
      {!profileId && <p>Select a profile first.</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {items.map((item) => (
          <MovieCard key={item.id} movie={item.movie} />
        ))}
      </div>
    </div>
  );
}
