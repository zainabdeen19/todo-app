import React from 'react';
import './FilterSortControls.css';

interface FilterSortControlsProps {
  filter: 'all' | 'active' | 'completed';
  sortBy: 'dueDate' | 'createdAt';
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
  onSortChange: (sortBy: 'dueDate' | 'createdAt') => void;
}

const FilterSortControls: React.FC<FilterSortControlsProps> = ({ 
  filter, 
  sortBy, 
  onFilterChange, 
  onSortChange 
}) => {
  return (
    <div className="filter-sort-controls">
      <div className="filter-control">
        <label htmlFor="filter">Filter:</label>
        <select 
          id="filter"
          value={filter} 
          onChange={(e) => onFilterChange(e.target.value as 'all' | 'active' | 'completed')}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      
      <div className="sort-control">
        <label htmlFor="sortBy">Sort by:</label>
        <select 
          id="sortBy"
          value={sortBy} 
          onChange={(e) => onSortChange(e.target.value as 'dueDate' | 'createdAt')}
        >
          <option value="dueDate">Due Date</option>
          <option value="createdAt">Creation Date</option>
        </select>
      </div>
    </div>
  );
};

export default FilterSortControls;