import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Wishlist.css';

function Wishlist({ wishlist, onAddToCart, onToggleWishlist }) {
  const navigate = useNavigate();

  return (
    <div className="wishlist-page">
      <h1 className="wishlist-page__title">♥ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="wishlist-page__empty">
          <span className="wishlist-page__empty-icon">🤍</span>
          <p className="wishlist-page__empty-title">Your wishlist is empty!</p>
          <p className="wishlist-page__empty-sub">Save cute outfits for your little one 😊</p>
          <button className="wishlist-page__browse-btn" onClick={() => navigate('/shop')}>
            Browse Collection 🌟
          </button>
        </div>
      ) : (
        <>
          <p className="wishlist-page__count">
            {wishlist.length} saved item{wishlist.length !== 1 ? 's' : ''}
          </p>
          <div className="wishlist-page__grid">
            {wishlist.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wishlist={wishlist}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                viewMode="grid"
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Wishlist;
