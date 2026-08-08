import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '16px 40px', backgroundColor: '#141414', color: '#fff'
    }}>
      <Link to="/" style={{ color: '#e50914', fontWeight: 'bold', fontSize: '24px', textDecoration: 'none' }}>
        FilmyFlix
      </Link>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
        <Link to="/watchlist" style={{ color: '#fff', textDecoration: 'none' }}>My List</Link>
        {user ? (
          <button onClick={handleLogout} style={{ background: 'none', border: '1px solid #fff', color: '#fff', padding: '6px 12px', cursor: 'pointer' }}>
            Logout ({user.name})
          </button>
        ) : (
          <Link to="/login" style={{ color: '#fff', textDecoration: 'none' }}>Login</Link>
        )}
      </div>
    </nav>
  );
}
