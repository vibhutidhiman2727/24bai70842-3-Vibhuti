import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductList from './components/ProductList';
import Pagination from './components/Pagination';
import { AlertCircle } from 'lucide-react';
import './App.css';

function App() {
  // State for products and fetching status
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for filters and search
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');
  const [categories, setCategories] = useState([]);

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  // State for Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    // Check local storage or default to dark (since we want a modern look)
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  // Apply theme to body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  // Fetch API data
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setProducts(data);
      
      // Extract unique categories
      const uniqueCategories = [...new Set(data.map(item => item.category))];
      setCategories(uniqueCategories);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter and sort products using useMemo for performance
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query)
      );
    }

    // 2. Category filter
    if (category !== 'all') {
      result = result.filter(p => p.category === category);
    }

    // 3. Sort
    switch (sortOrder) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'name-desc':
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        // default order based on ID (which is usually the default from API)
        result.sort((a, b) => a.id - b.id);
    }

    return result;
  }, [products, searchQuery, category, sortOrder]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, category, sortOrder]);

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = processedProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(processedProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="app-container">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <main>
        <Filters 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          category={category}
          setCategory={setCategory}
          categories={categories}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          fetchProducts={fetchProducts}
          loading={loading}
        />

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <h2>Loading products...</h2>
          </div>
        ) : error ? (
          <div className="error-state">
            <AlertCircle size={48} className="error-icon" />
            <h2>Oops! Something went wrong.</h2>
            <p>{error}</p>
            <button className="btn-refresh" onClick={fetchProducts} style={{ marginTop: '1rem' }}>
              Try Again
            </button>
          </div>
        ) : (
          <>
            <ProductList products={currentProducts} />
            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              paginate={paginate} 
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
