import React, { useState, useCallback } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Pages
import SignIn        from './pages/SignIn/SignIn';
import CreateAccount from './pages/CreateAccount/CreateAccount';
import Shop          from './pages/Shop/Shop';
import Wishlist      from './pages/Wishlist/Wishlist';

// Components
import Navbar      from './components/Navbar/Navbar';
import CartDrawer  from './components/CartDrawer/CartDrawer';
import Toast       from './components/Toast/Toast';

function App() {
  /* ── Auth ── */
  const [user, setUser] = useState(null);

  /* ── Cart ── */
  const [cart, setCart]         = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  /* ── Wishlist ── */
  const [wishlist, setWishlist] = useState([]);

  /* ── Toasts ── */
  const [toasts, setToasts] = useState([]);

  /* ─────────────────────────────────────────
     Helpers
  ───────────────────────────────────────── */
  const showToast = useCallback((msg) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, msg }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 2800);
  }, []);

  /* ─────────────────────────────────────────
     Cart Actions
  ───────────────────────────────────────── */
  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === product.id);
      if (found) return prev.map((x) => x.id === product.id ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.emoji} ${product.name} added to bag!`);
  }, [showToast]);

  const changeQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev.map((x) => x.id === id ? { ...x, qty: x.qty + delta } : x)
          .filter((x) => x.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((x) => x.id !== id));
  }, []);

  /* ─────────────────────────────────────────
     Wishlist Actions
  ───────────────────────────────────────── */
  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      if (prev.find((x) => x.id === product.id)) {
        showToast('Removed from wishlist');
        return prev.filter((x) => x.id !== product.id);
      }
      showToast(`${product.emoji} ${product.name} saved! ♡`);
      return [...prev, product];
    });
  }, [showToast]);

  /* ─────────────────────────────────────────
     Auth Actions
  ───────────────────────────────────────── */
  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setWishlist([]);
  };

  const cartCount = cart.reduce((a, c) => a + c.qty, 0);

  /* ─────────────────────────────────────────
     Render
  ───────────────────────────────────────── */

  // Not logged in → only show auth pages
  if (!user) {
    return (
      <>
        <Routes>
          <Route path="/signin"         element={<SignIn setUser={setUser} />} />
          <Route path="/create-account" element={<CreateAccount setUser={setUser} />} />
          <Route path="*"               element={<Navigate to="/signin" replace />} />
        </Routes>
        {toasts.map((t) => <Toast key={t.id} message={t.msg} />)}
      </>
    );
  }

  // Logged in → show full app
  return (
    <div className="app-root">
      <Navbar
        user={user}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartOpen={() => setCartOpen(true)}
        onLogout={handleLogout}
      />

      <Routes>
        <Route
          path="/shop"
          element={
            <Shop
              wishlist={wishlist}
              onAddToCart={addToCart}
              onToggleWishlist={toggleWishlist}
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              onAddToCart={addToCart}
              onToggleWishlist={toggleWishlist}
            />
          }
        />
        <Route path="*" element={<Navigate to="/shop" replace />} />
      </Routes>

      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onChangeQty={changeQty}
          onRemove={removeFromCart}
        />
      )}

      {toasts.map((t) => <Toast key={t.id} message={t.msg} />)}
    </div>
  );
}

export default App;
