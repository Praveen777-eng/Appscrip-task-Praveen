'use client';

import { useState, useMemo } from 'react';
import { Product } from '../lib/types';
import ProductCard from './ProductCard'
import FilterSidebar from './FilterSidebar'
import MobileFilters from './MobileFilters'

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categories = useMemo(() => {
    return Array.from(new Set(products.map(p => p.category)));
  }, [products]);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedCategories.length > 0) {
      filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }

    switch (sortBy) {
      case 'price-low':
        return [...filtered].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...filtered].sort((a, b) => b.price - a.price);
      case 'newest':
        return [...filtered].reverse();
      case 'popular':
        return [...filtered].sort((a, b) => b.rating.count - a.rating.count);
      default:
        return filtered;
    }
  }, [products, selectedCategories, sortBy]);

  return (
    <section className="product-section">
      <div className="product-controls">
        <div className="product-count">
          <span className="count-text">{filteredProducts.length} ITEMS</span>
          <button 
            className="filter-toggle-desktop"
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? '< HIDE FILTER' : '> SHOW FILTER'}
          </button>
          <button 
            className="filter-toggle-mobile"
            onClick={() => setShowFilters(!showFilters)}
          >
            FILTER
          </button>
        </div>
        
        <div className="sort-dropdown">
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="recommended">RECOMMENDED</option>
            <option value="newest">NEWEST FIRST</option>
            <option value="popular">POPULAR</option>
            <option value="price-high">PRICE: HIGH TO LOW</option>
            <option value="price-low">PRICE: LOW TO HIGH</option>
          </select>
        </div>
      </div>

      <div className="product-content">
        {showFilters && (
          <>
            <FilterSidebar 
              categories={categories}
              selectedCategories={selectedCategories}
              onCategoryChange={setSelectedCategories}
            />
            <MobileFilters 
              categories={categories}
              selectedCategories={selectedCategories}
              onCategoryChange={setSelectedCategories}
              onClose={() => setShowFilters(false)}
            />
          </>
        )}
        
        <div className={`product-grid ${showFilters ? 'with-filters' : ''}`}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
