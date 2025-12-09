import { Todo, Category } from '../types';

class InMemoryDatabase {
  private todos: Todo[] = [];
  private categories: Category[] = [];
  public getAllTodos(): Todo[] {
    return this.todos;
  }

  public getTodoById(id: string): Todo | undefined {
    return this.todos.find(todo => todo.id === id);
  }

  public createTodo(todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>): Todo {
    const newTodo: Todo = {
      ...todo,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  public updateTodo(id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>): Todo | null {
    const index = this.todos.findIndex(todo => todo.id === id);
    if (index === -1) return null;

    this.todos[index] = {
      ...this.todos[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    return this.todos[index];
  }

  public deleteTodo(id: string): boolean {
    const initialLength = this.todos.length;
    this.todos = this.todos.filter(todo => todo.id !== id);
    return this.todos.length !== initialLength;
  }
  public getAllCategories(): Category[] {
    return this.categories;
  }

  public getCategoryById(id: string): Category | undefined {
    return this.categories.find(category => category.id === id);
  }

  public createCategory(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>): Category {
    const existingCategory = this.categories.find(c => c.name === category.name);
    if (existingCategory) {
      return existingCategory;
    }

    const newCategory: Category = {
      ...category,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.categories.push(newCategory);
    return newCategory;
  }

  public updateCategory(id: string, updates: Partial<Omit<Category, 'id' | 'createdAt'>>): Category | null {
    const index = this.categories.findIndex(category => category.id === id);
    if (index === -1) return null;

    this.categories[index] = {
      ...this.categories[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    return this.categories[index];
  }

  public deleteCategory(id: string): boolean {
    const initialLength = this.categories.length;
    this.categories = this.categories.filter(category => category.id !== id);
    return this.categories.length !== initialLength;
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
  
  public initializeDefaultCategories(): void {
    if (this.categories.length === 0) {
      this.createCategory({ name: 'Personal' });
      this.createCategory({ name: 'Work' });
      this.createCategory({ name: 'Shopping' });
    }
  }
}

const db = new InMemoryDatabase();
export default db;