import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      login({ name: res.data.name, email: res.data.email }, res.data.token);
      navigate('/');
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '60px' }}>
      <form onSubmit={handleSubmit} style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2>Login to FilmyFlix</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
        <p>New here? <Link to="/signup">Sign up</Link></p>
        <a href="https://filmyflix-production-0624.up.railway.app/oauth2/authorization/google">
  <button type="button" style={{ marginTop: '10px', width: '100%' }}>
    Login with Google
  </button>
</a>
      </form>
    </div>
  );
}
