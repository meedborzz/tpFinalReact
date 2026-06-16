import React, { useState, useCallback, memo } from 'react';
import { useTheme } from '../context/ThemeContext';

function PostSearch({ 
  onSearch, 
  onTagSelect, 
  availableTags = [], 
  selectedTag = '' 
}) {
  const [searchInput, setSearchInput] = useState('');
  
  const { isDark } = useTheme();
  
  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setSearchInput(value);
    onSearch(value);
  }, [onSearch]);
  
  const handleClear = useCallback(() => {
    setSearchInput('');
    onSearch('');
  }, [onSearch]);
  
  const inputThemeClasses = isDark ? 'bg-dark text-light border-secondary placeholder-light' : '';
  
  return (
    <div className="row g-3">
      <div className="col-md-8">
        <div className="input-group shadow-sm" style={{ borderRadius: '0.75rem', overflow: 'hidden' }}>
          <span className={`input-group-text input-glass border-end-0 bg-transparent text-primary px-3`}>
            <i className="bi bi-search"></i>
          </span>
          <input
            type="text"
            className={`form-control input-glass border-start-0 ps-0 shadow-none py-2 ${inputThemeClasses}`}
            placeholder="Rechercher des articles..."
            value={searchInput}
            onChange={handleSearchChange}
            aria-label="Rechercher"
          />
          {searchInput && (
            <button 
              className={`btn input-glass border-start-0 text-muted px-3 ${inputThemeClasses}`} 
              type="button"
              onClick={handleClear}
            >
              <i className="bi bi-x-circle-fill"></i>
            </button>
          )}
        </div>
      </div>
      
      <div className="col-md-4">
        <select 
          className={`form-select input-glass shadow-sm py-2 ${inputThemeClasses}`}
          value={selectedTag}
          onChange={(e) => onTagSelect(e.target.value)}
          aria-label="Filtrer par tag"
        >
          <option value="">🎯 Tous les tags</option>
          {availableTags.map(tag => (
            <option key={tag} value={tag}>{tag}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default memo(PostSearch);