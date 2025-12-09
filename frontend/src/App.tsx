import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from './app/store';
import { fetchTodos, fetchTodosByCategory } from './features/todos/todosSlice';
import { fetchCategories } from './features/categories/categoriesSlice';
import TodoList from './components/TodoList';
import CategoryList from './components/CategoryList';
import TodoForm from './components/TodoForm';
import CategoryForm from './components/CategoryForm';
import FilterSortControls from './components/FilterSortControls';
import './App.css';

function App() {
  const dispatch: AppDispatch = useDispatch();
  const { categories, status: categoriesStatus } = useSelector((state: RootState) => state.categories);
  const { todos, status: todosStatus } = useSelector((state: RootState) => state.todos);
  
  const [selectedCategoryId, setSelectedCategoryId] = React.useState<string | null>(null);
  const [filter, setFilter] = React.useState<'all' | 'active' | 'completed'>('all');
  const [sortBy, setSortBy] = React.useState<'dueDate' | 'createdAt'>('dueDate');

  React.useEffect(() => {
    dispatch(fetchCategories());
    const timer = setTimeout(() => {
      dispatch(fetchTodos());
    }, 100);
    
    return () => clearTimeout(timer);
  }, [dispatch]);

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const sortedTodos = [...filteredTodos].sort((a, b) => {
    if (sortBy === 'dueDate') {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    } else {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }
  });

  const categorizedTodos = selectedCategoryId 
    ? sortedTodos.filter(todo => todo.categoryId === selectedCategoryId)
    : sortedTodos;

  const handleCategorySelect = React.useCallback((categoryId: string | null) => {
    setSelectedCategoryId(categoryId);
    if ((handleCategorySelect as any).timer) {
      clearTimeout((handleCategorySelect as any).timer);
    }
    (handleCategorySelect as any).timer = setTimeout(() => {
      if (categoryId) {
        dispatch(fetchTodosByCategory(categoryId));
      } else {
        dispatch(fetchTodos());
      }
    }, 300); 
  }, [dispatch]);

  const isLoading = categoriesStatus === 'loading' || todosStatus === 'loading';

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo App</h1>
      </header>
      
      {isLoading ? (
        <div className="loading">Loading...</div>
      ) : (
        <main className="app-main">
          <div className="sidebar">
            <CategoryForm />
            <CategoryList 
              categories={categories} 
              selectedCategoryId={selectedCategoryId}
              onCategorySelect={handleCategorySelect}
            />
          </div>
          
          <div className="main-content">
            <div className="controls">
              <TodoForm />
              <FilterSortControls 
                filter={filter}
                sortBy={sortBy}
                onFilterChange={setFilter}
                onSortChange={setSortBy}
              />
            </div>
            
            <TodoList 
              todos={categorizedTodos}
              onCategorySelect={handleCategorySelect}
            />
          </div>
        </main>
      )}
    </div>
  );
}

export default App;