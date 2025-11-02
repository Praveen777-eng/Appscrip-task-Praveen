'use client';

interface MobileFiltersProps {
  categories: string[];
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
  onClose: () => void;
}

export default function MobileFilters({ 
  categories, 
  selectedCategories, 
  onCategoryChange,
  onClose 
}: MobileFiltersProps) {
  return (
    <div className="mobile-filters">
      <div className="mobile-filters-header">
        <h2>FILTERS</h2>
        <button onClick={onClose} aria-label="Close filters">×</button>
      </div>
      
      <div className="mobile-filters-content">
        {categories.map(category => (
          <label key={category} className="filter-checkbox">
            <input
              type="checkbox"
              checked={selectedCategories.includes(category)}
              onChange={() => {
                if (selectedCategories.includes(category)) {
                  onCategoryChange(selectedCategories.filter(c => c !== category));
                } else {
                  onCategoryChange([...selectedCategories, category]);
                }
              }}
            />
            <span>{category.toUpperCase()}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
