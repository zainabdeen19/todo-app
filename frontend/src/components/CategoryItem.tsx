import React from 'react';
import { Category } from '../types';
import './CategoryItem.css';

interface CategoryItemProps {
  category: Category;
  isSelected: boolean;
  onSelect: (categoryId: string) => void;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ 
  category, 
  isSelected, 
  onSelect 
}) => {
  return (
    <li 
      className={`category-item ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(category.id)}
    >
      {category.name}
    </li>
  );
};

export default CategoryItem;