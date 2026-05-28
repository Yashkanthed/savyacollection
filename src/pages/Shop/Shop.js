import React, { useState } from 'react';
import Sidebar     from '../../components/Sidebar/Sidebar';
import ProductCard from '../../components/ProductCard/ProductCard';
import AIPanel     from '../../components/AIPanel/AIPanel';
import GenderTabs  from '../../components/GenderTabs/GenderTabs';
import PRODUCTS, { AGE_GROUPS } from '../../data/products';
import './Shop.css';

function Shop({ wishlist, onAddToCart, onToggleWishlist }) {
  const [gender,     setGender]     = useState('all');
  const [viewMode,   setViewMode]   = useState('grid');
  const [search,     setSearch]     = useState('');
  const [activeAges, setActiveAges] = useState([]);
  const [minP,       setMinP]       = useState(0);
  const [maxP,       setMaxP]       = useState(2000);
  const [sort,       setSort]       = useState('default');

  const toggleAge = (age) =>
    setActiveAges((prev) =>
      prev.includes(age) ? prev.filter((a) => a !== age) : [...prev, age]
    );

  /* Filter + Sort */
  const filtered = (() => {
    let list = PRODUCTS.filter((p) => {
      const q   = search.toLowerCase();
      const mQ  = !q || p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || p.ageGroup.includes(q);
      const mG  = gender === 'all' || p.gender === gender;
      const mA  = activeAges.length === 0 || activeAges.includes(p.ageGroup);
      const mP  = p.price >= minP && p.price <= maxP;
      return mQ && mG && mA && mP;
    });
    if (sort === 'low')     list.sort((a, b) => a.price - b.price);
    if (sort === 'high')    list.sort((a, b) => b.price - a.price);
    if (sort === 'newest')  list.sort((a, b) => b.isNew  - a.isNew);
    if (sort === 'popular') list.sort((a, b) => b.popular - a.popular);
    return list;
  })();

  const titleLabel =
    gender === 'boy'  ? '👦 Boys Collection'  :
    gender === 'girl' ? '👧 Girls Collection' :
    '✨ All Kids';

  return (
    <div className="shop-page">
      {/* Gender Tabs */}
      <GenderTabs active={gender} onChange={setGender} />

      <div className="shop-page__body">
        {/* Sidebar */}
        <Sidebar
          ageGroups={AGE_GROUPS}
          activeAges={activeAges}
          onToggleAge={toggleAge}
          minP={minP} maxP={maxP}
          onMinP={setMinP} onMaxP={setMaxP}
          sort={sort} onSort={setSort}
        />

        {/* Main */}
        <main className="shop-page__main">
          {/* Topbar */}
          <div className="shop-page__topbar">
            <div className="shop-page__search-wrap">
              <span className="shop-page__search-ico">⌕</span>
              <input
                className="shop-page__search"
                placeholder="Search rompers, frocks, sets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="shop-page__view-toggle">
              <button className={`shop-page__vtbtn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')} aria-label="Grid view">⊞</button>
              <button className={`shop-page__vtbtn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')} aria-label="List view">☰</button>
            </div>
          </div>

          {/* Heading */}
          <div className="shop-page__header">
            <h1 className={`shop-page__title shop-page__title--${gender}`}>{titleLabel}</h1>
            <span className="shop-page__count">{filtered.length} product{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="shop-page__empty">
              <span className="shop-page__empty-icon">🔍</span>
              <p className="shop-page__empty-title">No products found</p>
              <p className="shop-page__empty-sub">Try adjusting your filters</p>
            </div>
          ) : (
            <div className={`shop-page__grid ${viewMode === 'list' ? 'shop-page__grid--list' : ''}`}>
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  wishlist={wishlist}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  viewMode={viewMode}
                />
              ))}
            </div>
          )}
        </main>

        {/* AI Panel */}
        <AIPanel onAddToCart={onAddToCart} />
      </div>
    </div>
  );
}

export default Shop;
