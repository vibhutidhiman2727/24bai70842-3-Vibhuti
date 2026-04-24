import React from 'react';
import ProductCard from './ProductCard';
import { PackageOpen } from 'lucide-react';

const ProductList = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <PackageOpen size={48} className="empty-icon" />
        <h2>No Products Found</h2>
        <p>Try adjusting your search or filter criteria.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
