import React from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../app/store';
import { Todo } from '../types';
import { updateTodo, deleteTodo } from '../features/todos/todosSlice';
import './TodoItem.css';

interface TodoItemProps {
  todo: Todo;
  onCategorySelect: (categoryId: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onCategorySelect }) => {
  const dispatch: AppDispatch = useDispatch();
  
  const handleToggleComplete = () => {
    dispatch(updateTodo({ 
      id: todo.id, 
      updates: { completed: !todo.completed } 
    }));
  };
  
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      dispatch(deleteTodo(todo.id));
    }
  };
  
  const handleCategoryClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onCategorySelect(todo.categoryId);
  };
  
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <h3 className="todo-title">{todo.title}</h3>
        <p className="todo-description">{todo.description}</p>
        <div className="todo-meta">
          <span>Due: {new Date(todo.dueDate).toLocaleDateString()}</span>
          <span> | </span>
          <span 
            className="todo-category" 
            onClick={handleCategoryClick}
          >
            Category: {todo.categoryId}
          </span>
        </div>
      </div>
      
      <div className="todo-actions">
        <button 
          className={`btn ${todo.completed ? 'btn-success' : 'btn-secondary'}`}
          onClick={handleToggleComplete}
        >
          {todo.completed ? 'Mark Incomplete' : 'Mark Complete'}
        </button>
        <button className="btn btn-danger" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;