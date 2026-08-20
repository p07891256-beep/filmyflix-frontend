import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function OAuthSuccess() {
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    const name = params.get('name');
    const email = params.get('email');

    if (token) {
      login({ name, email }, token);
      navigate('/');
    } else {
      navigate('/login');
    }
  }, [login, navigate]);

  return <p style={{ color: '#fff', padding: '40px' }}>Logging you in...</p>;
}