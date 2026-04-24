import React from 'react';
import { Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.title} 
          className="product-image"
          loading="lazy"
        />
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title" title={product.title}>{product.title}</h3>
        
        <div className="product-footer">
          <span className="product-price">₹{(product.price * 83).toFixed(2)}</span>
          <div className="product-rating">
            <Star className="star-icon" size={16} fill="currentColor" />
            <span>{product.rating?.rate || '0.0'} ({product.rating?.count || 0})</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
