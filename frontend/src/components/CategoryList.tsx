import React from 'react';
import { Category } from '../types';
import CategoryItem from './CategoryItem';
import './CategoryList.css';

interface CategoryListProps {
  categories: Category[];
  selectedCategoryId: string | null;
  onCategorySelect: (categoryId: string | null) => void;
}

const CategoryList: React.FC<CategoryListProps> = ({ 
  categories, 
  selectedCategoryId, 
  onCategorySelect 
}) => {
  return (
    <div className="category-list-container">
      <h2>Categories</h2>
      <ul className="category-list">
        <li 
          className={`category-item ${selectedCategoryId === null ? 'selected' : ''}`}
          onClick={() => onCategorySelect(null)}
        >
          All Categories
        </li>
        {categories.map(category => (
          <CategoryItem
            key={category.id}
            category={category}
            isSelected={category.id === selectedCategoryId}
            onSelect={onCategorySelect}
          />
        ))}
      </ul>
    </div>
  );
};

export default CategoryList;