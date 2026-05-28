import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../SignIn/SignIn.css'; // reuse shared auth CSS

function CreateAccount({ setUser }) {
  const navigate = useNavigate();
  const [fullName,  setFullName]  = useState('');
  const [email,     setEmail]     = useState('');
  const [password,  setPassword]  = useState('');
  const [confirm,   setConfirm]   = useState('');
  const [error,     setError]     = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !email || !password || !confirm) { setError('Please fill in all fields'); return; }
    if (password !== confirm)  { setError('Passwords do not match'); return; }
    if (password.length < 6)   { setError('Password must be at least 6 characters'); return; }
    setUser({ name: fullName, email, avatar: fullName[0].toUpperCase() });
    navigate('/shop');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-card__logo">SAVYA <span>COLLECTION</span></div>
        <p className="auth-card__sub">👶 Kids Fashion · Ages 0–10 Years 👦👧</p>

        <h2 className="auth-card__heading">Create Account</h2>
        <p className="auth-card__desc">Join Savya and find the cutest kids outfits! 🌟</p>

        {error && <div className="auth-card__error">⚠️ {error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form__group">
            <label className="auth-form__label">Full Name</label>
            <input className="auth-form__input" type="text" placeholder="Your full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>

          <div className="auth-form__group">
            <label className="auth-form__label">Email Address</label>
            <input className="auth-form__input" type="email" placeholder="parent@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="auth-form__group">
            <label className="auth-form__label">Password</label>
            <input className="auth-form__input" type="password" placeholder="Minimum 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <div className="auth-form__group">
            <label className="auth-form__label">Confirm Password</label>
            <input className="auth-form__input" type="password" placeholder="Re-enter password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          </div>

          <button className="auth-form__btn" type="submit">Create Account 🌟</button>
        </form>

        <p className="auth-card__switch" style={{ marginTop: '1.25rem' }}>
          Already have an account?{' '}
          <Link to="/signin" className="auth-card__link">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default CreateAccount;
