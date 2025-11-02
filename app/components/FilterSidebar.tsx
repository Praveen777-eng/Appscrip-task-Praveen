'use client';

import { useState } from 'react';

interface FilterSidebarProps {
  categories: string[];
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
}

export default function FilterSidebar({ 
  categories, 
  selectedCategories, 
  onCategoryChange 
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(['category']);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleCategoryToggle = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter(c => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  return (
    <aside className="filter-sidebar">
      <div className="filter-header">
        <input type="checkbox" id="customizable" />
        <label htmlFor="customizable">CUSTOMIZABLE</label>
      </div>

      <div className="filter-section">
        <button 
          className="filter-section-header"
          onClick={() => toggleSection('ideal-for')}
        >
          <span>IDEAL FOR</span>
          <span>{expandedSections.includes('ideal-for') ? '∧' : '∨'}</span>
        </button>
        {expandedSections.includes('ideal-for') && (
          <div className="filter-section-content">
            <a href="#all" className="filter-link">All</a>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button 
          className="filter-section-header"
          onClick={() => toggleSection('occasion')}
        >
          <span>OCCASION</span>
          <span>{expandedSections.includes('occasion') ? '∧' : '∨'}</span>
        </button>
        {expandedSections.includes('occasion') && (
          <div className="filter-section-content">
            <a href="#all" className="filter-link">All</a>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button 
          className="filter-section-header"
          onClick={() => toggleSection('work')}
        >
          <span>WORK</span>
          <span>{expandedSections.includes('work') ? '∧' : '∨'}</span>
        </button>
        {expandedSections.includes('work') && (
          <div className="filter-section-content">
            <a href="#all" className="filter-link">All</a>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button 
          className="filter-section-header"
          onClick={() => toggleSection('fabric')}
        >
          <span>FABRIC</span>
          <span>{expandedSections.includes('fabric') ? '∧' : '∨'}</span>
        </button>
        {expandedSections.includes('fabric') && (
          <div className="filter-section-content">
            <a href="#all" className="filter-link">All</a>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button 
          className="filter-section-header"
          onClick={() => toggleSection('segment')}
        >
          <span>SEGMENT</span>
          <span>{expandedSections.includes('segment') ? '∧' : '∨'}</span>
        </button>
        {expandedSections.includes('segment') && (
          <div className="filter-section-content">
            <a href="#all" className="filter-link">All</a>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button 
          className="filter-section-header"
          onClick={() => toggleSection('suitable-for')}
        >
          <span>SUITABLE FOR</span>
          <span>{expandedSections.includes('suitable-for') ? '∧' : '∨'}</span>
        </button>
        {expandedSections.includes('suitable-for') && (
          <div className="filter-section-content">
            <a href="#all" className="filter-link">All</a>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button 
          className="filter-section-header"
          onClick={() => toggleSection('raw-materials')}
        >
          <span>RAW MATERIALS</span>
          <span>{expandedSections.includes('raw-materials') ? '∧' : '∨'}</span>
        </button>
        {expandedSections.includes('raw-materials') && (
          <div className="filter-section-content">
            <a href="#all" className="filter-link">All</a>
          </div>
        )}
      </div>

      <div className="filter-section">
        <button 
          className="filter-section-header"
          onClick={() => toggleSection('pattern')}
        >
          <span>PATTERN</span>
          <span>{expandedSections.includes('pattern') ? '∧' : '∨'}</span>
        </button>
        {expandedSections.includes('pattern') && (
          <div className="filter-section-content">
            <a href="#all" className="filter-link">All</a>
          </div>
        )}
      </div>
    </aside>
  );
}
