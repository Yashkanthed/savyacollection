import React from 'react';
import './Sidebar.css';

function Sidebar({ ageGroups, activeAges, onToggleAge, minP, maxP, onMinP, onMaxP, sort, onSort }) {
  return (
    <aside className="sidebar">

      {/* Age Group */}
      <div className="sidebar__section">
        <h3 className="sidebar__title">Age Group</h3>
        {ageGroups.map((age) => (
          <label key={age} className="sidebar__filter-row">
            <input
              type="checkbox"
              checked={activeAges.includes(age)}
              onChange={() => onToggleAge(age)}
            />
            <span>{age}</span>
          </label>
        ))}
      </div>

      {/* Price Range */}
      <div className="sidebar__section">
        <h3 className="sidebar__title">Price Range (₹)</h3>
        <div className="sidebar__price-row">
          <input className="sidebar__price-inp" type="number" placeholder="Min" value={minP} onChange={(e) => onMinP(+e.target.value)} />
          <span className="sidebar__dash">–</span>
          <input className="sidebar__price-inp" type="number" placeholder="Max" value={maxP} onChange={(e) => onMaxP(+e.target.value)} />
        </div>
      </div>

      {/* Sort */}
      <div className="sidebar__section">
        <h3 className="sidebar__title">Sort By</h3>
        <select className="sidebar__select" value={sort} onChange={(e) => onSort(e.target.value)}>
          <option value="default">Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="newest">Newest First</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>

    </aside>
  );
}

export default Sidebar;
