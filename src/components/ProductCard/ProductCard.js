import React from 'react';
import './ProductCard.css';

function ProductCard({ product, wishlist, onAddToCart, onToggleWishlist, viewMode }) {
  const { id, name, emoji, gender, ageGroup, price, oldPrice, badge, sizes } = product;

  const discount = oldPrice ? Math.round((1 - price / oldPrice) * 100) : 0;
  const isWished = wishlist.some((w) => w.id === id);
  const isList   = viewMode === 'list';

  return (
    <article className={`card card--${gender} ${isList ? 'card--list' : ''}`}>

      {/* ── Image Section ── */}
      <div className={`card__img card__img--${gender}`}>
        {badge === 'sale' && <span className="card__badge card__badge--sale">-{discount}%</span>}
        {badge === 'new'  && <span className="card__badge card__badge--new">NEW</span>}

        <span className="card__emoji" style={{ fontSize: isList ? 38 : 62 }}>{emoji}</span>

        <span className={`card__age card__age--${gender}`}>{ageGroup}</span>

        <button
          className={`card__wish ${isWished ? 'card__wish--active' : ''}`}
          onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
          aria-label={isWished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isWished ? '❤️' : '🤍'}
        </button>
      </div>

      {/* ── Info Section ── */}
      <div className="card__info">
        <p className={`card__gender card__gender--${gender}`}>
          {gender === 'boy' ? '👦 Boy' : '👧 Girl'}
        </p>

        <h3 className="card__name">{name}</h3>

        <div className="card__price">
          <span className="card__price-current">₹{price.toLocaleString()}</span>
          {oldPrice && (
            <>
              <span className="card__price-old">₹{oldPrice.toLocaleString()}</span>
              <span className="card__price-off">-{discount}%</span>
            </>
          )}
        </div>

        <div className="card__sizes">
          {sizes.slice(0, 5).map((s) => (
            <span key={s} className="card__size">{s}</span>
          ))}
        </div>

        <button
          className={`card__add-btn card__add-btn--${gender}`}
          onClick={() => onAddToCart(product)}
        >
          🛒 Add to Bag
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
