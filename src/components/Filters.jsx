import React from 'react';
import { Search, RefreshCw } from 'lucide-react';

const Filters = ({ 
  searchQuery, 
  setSearchQuery, 
  category, 
  setCategory, 
  categories, 
  sortOrder, 
  setSortOrder,
  fetchProducts,
  loading
}) => {
  return (
    <div className="filters-container">
      <div className="search-bar">
        <Search className="search-icon" size={18} />
        <input 
          type="text" 
          placeholder="Search products..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <select 
        className="filter-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All Categories</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>

      <select 
        className="filter-select"
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="default">Sort By: Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name-asc">Name: A to Z</option>
        <option value="name-desc">Name: Z to A</option>
      </select>

      <button 
        className="btn-refresh" 
        onClick={fetchProducts}
        disabled={loading}
      >
        <RefreshCw size={18} className={loading ? 'spinner-icon' : ''} />
        Refresh
      </button>
    </div>
  );
};

export default Filters;
