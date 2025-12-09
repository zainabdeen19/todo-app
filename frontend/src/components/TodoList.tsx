import React from 'react';
import { Todo } from '../types';
import TodoItem from './TodoItem';
import './TodoList.css';

interface TodoListProps {
  todos: Todo[];
  onCategorySelect: (categoryId: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onCategorySelect }) => {
  if (todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <p>No todos found. Add a new todo to get started!</p>
      </div>
    );
  }

  return (
    <div className="todo-list-container">
      <h2>Todos</h2>
      <ul className="todo-list">
        {todos.map(todo => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onCategorySelect={onCategorySelect}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;