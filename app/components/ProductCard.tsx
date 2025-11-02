'use client';

import { useState } from 'react';
import { Product } from '../lib/types';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        <Image
          src={product.image}
          alt={`${product.title} - Premium ${product.category}`}
          width={300}
          height={400}
          className="product-image"
          loading="lazy"
        />
        {product.rating.count < 50 && (
          <span className="badge-new">NEW PRODUCT</span>
        )}
        {product.rating.count === 0 && (
          <span className="badge-out-of-stock">OUT OF STOCK</span>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <div className="product-footer">
          <p className="product-subtitle">
            <a href={`#${product.category}`}>
              Sign in or Create an account to see pricing
            </a>
          </p>
          <button 
            className={`wishlist-btn ${isLiked ? 'liked' : ''}`}
            onClick={() => setIsLiked(!isLiked)}
            aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill={isLiked ? 'red' : 'none'}>
              <path 
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" 
                stroke="currentColor" 
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
