import React from 'react';
import './CartDrawer.css';

function CartDrawer({ cart, onClose, onChangeQty, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />

      <div className="cart-drawer">
        {/* Header */}
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">🛍 Shopping Bag</h2>
          <button className="cart-drawer__close" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {/* Body */}
        <div className="cart-drawer__body">
          {cart.length === 0 ? (
            <div className="cart-drawer__empty">
              <span className="cart-drawer__empty-icon">🛒</span>
              <p className="cart-drawer__empty-title">Your bag is empty!</p>
              <p className="cart-drawer__empty-sub">Add something cute for your little one 😊</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className={`cart-item__img cart-item__img--${item.gender}`}>{item.emoji}</div>

                <div className="cart-item__info">
                  <p className={`cart-item__gender cart-item__gender--${item.gender}`}>
                    {item.gender === 'boy' ? '👦 Boy' : '👧 Girl'} · {item.ageGroup}
                  </p>
                  <p className="cart-item__name">{item.name}</p>

                  <div className="cart-item__qty-row">
                    <button className="cart-item__qty-btn" onClick={() => onChangeQty(item.id, -1)}>−</button>
                    <span className="cart-item__qty-val">{item.qty}</span>
                    <button className="cart-item__qty-btn" onClick={() => onChangeQty(item.id, 1)}>+</button>
                    <span className="cart-item__price">₹{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                </div>

                <button className="cart-item__remove" onClick={() => onRemove(item.id)} aria-label="Remove">🗑</button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__row"><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
            <div className="cart-drawer__row"><span>Shipping</span><span className="cart-drawer__free">FREE 🎉</span></div>
            <div className="cart-drawer__total"><span>Total</span><span>₹{total.toLocaleString()}</span></div>
            <button className="cart-drawer__checkout-btn">🔒 Secure Checkout</button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
