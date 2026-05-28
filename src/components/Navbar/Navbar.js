import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, cartCount, wishlistCount, onCartOpen, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="navbar">
      {/* ── Logo ── */}
      <div className="navbar__logo" onClick={() => navigate('/shop')}>
        SAVYA <span>COLLECTION</span>
        <small>KIDS FASHION · AGES 0–10</small>
      </div>

      {/* ── Nav Links ── */}
      <ul className="navbar__links">
        <li>
          <button
            className={`navbar__link ${location.pathname === '/shop' ? 'navbar__link--active' : ''}`}
            onClick={() => navigate('/shop')}
          >
            🏠 Shop
          </button>
        </li>
        <li>
          <button
            className={`navbar__link ${location.pathname === '/wishlist' ? 'navbar__link--active' : ''}`}
            onClick={() => navigate('/wishlist')}
          >
            ♥ Wishlist
            {wishlistCount > 0 && <span className="navbar__badge">{wishlistCount}</span>}
          </button>
        </li>
      </ul>

      {/* ── Right Actions ── */}
      <div className="navbar__right">
        {/* Cart */}
        <button className="navbar__icon-btn" onClick={onCartOpen} aria-label="Open cart">
          🛒
          {cartCount > 0 && <span className="navbar__badge navbar__badge--cart">{cartCount}</span>}
        </button>

        {/* User Avatar + Name + Logout */}
        <div className="navbar__user">
          <div className="navbar__avatar">{user?.avatar || 'U'}</div>
          <div className="navbar__user-info">
            <span className="navbar__username">{user?.name}</span>
            <button className="navbar__logout" onClick={onLogout}>Sign out</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
