'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Product } from '../lib/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <article className="product-card">
      {/* Image Container */}
      <div className="product-image-wrapper">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="product-image"
          priority
        />

        {/* Badge Section */}
        <div className="badge-container">
          {product.rating.count < 50 && product.rating.count > 0 && (
            <span className="badge-new">NEW</span>
          )}
          {product.rating.count === 0 && (
            <span className="badge-out-of-stock">OUT OF STOCK</span>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>

        <p className="product-price">
          Sign in or Create an account to see pricing
        </p>

        {/* Footer with Subtitle and Wishlist */}
        <div className="product-footer">
          <p className="product-subtitle">
            <a href="#signup">Sign in or Create an account to see pricing</a>
          </p>
          
          {/* Wishlist Button - Bottom Right */}
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`wishlist-btn ${isLiked ? 'liked' : ''}`}
            aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={isLiked}
          >
            <svg
              viewBox="0 0 24 24"
              fill={isLiked ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* Rating */}
        {product.rating.count > 0 && (
          <div className="rating-section">
            <span className="rating-value">{product.rating.rate}</span>
            <span className="rating-count">({product.rating.count})</span>
          </div>
        )}
      </div>
    </article>
  );
}
