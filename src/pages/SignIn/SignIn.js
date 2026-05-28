import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './SignIn.css';

function SignIn({ setUser }) {
  const navigate = useNavigate();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields'); return; }
    const name = email.split('@')[0];
    setUser({ name, email, avatar: name[0].toUpperCase() });
    navigate('/shop');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-card__logo">SAVYA <span>COLLECTION</span></div>
        <p className="auth-card__sub">👶 Kids Fashion · Ages 0–10 Years 👦👧</p>

        <h2 className="auth-card__heading">Welcome Back!</h2>
        <p className="auth-card__desc">Sign in to shop for your little one 🛍️</p>

        {error && <div className="auth-card__error">⚠️ {error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form__group">
            <label className="auth-form__label">Email Address</label>
            <input
              className="auth-form__input"
              type="email"
              placeholder="parent@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="auth-form__group">
            <label className="auth-form__label">Password</label>
            <input
              className="auth-form__input"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <p className="auth-form__forgot">Forgot password?</p>

          <button className="auth-form__btn" type="submit">Sign In 🎉</button>
        </form>

        <div className="auth-card__or"><span>or</span></div>

        <button
          className="auth-card__guest-btn"
          onClick={() => { setUser({ name: 'Guest', email: '', avatar: 'G' }); navigate('/shop'); }}
        >
          Browse as Guest 👀
        </button>

        <p className="auth-card__switch">
          Don't have an account?{' '}
          <Link to="/create-account" className="auth-card__link">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default SignIn;
