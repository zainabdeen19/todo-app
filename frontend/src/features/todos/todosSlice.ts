import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Todo, CreateTodoRequest, UpdateTodoRequest } from '../../types';

const API_BASE_URL = '/api/todos';
const requestCache = new Map<string, Promise<any>>();
const CACHE_DURATION = 5000; 
const fetchWithCache = async (url: string, options?: RequestInit) => {
  const cacheKey = `${url}_${JSON.stringify(options)}`;
  if (requestCache.has(cacheKey)) {
    const cached = requestCache.get(cacheKey);
    if (cached) return cached;
  }
  const request = fetchWithTimeout(url, options, 10000);
  requestCache.set(cacheKey, request);
  setTimeout(() => {
    requestCache.delete(cacheKey);
  }, CACHE_DURATION);
  
  return request;
};
const fetchWithTimeout = (url: string, options: RequestInit = {}, timeout: number = 10000): Promise<Response> => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Request timeout'));
    }, timeout);
    
    fetch(url, options)
      .then(response => {
        clearTimeout(timer);
        resolve(response);
      })
      .catch(err => {
        clearTimeout(timer);
        reject(err);
      });
  });
};

interface TodosState {
  todos: Todo[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: TodosState = {
  todos: [],
  status: 'idle',
  error: null,
};

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const response = await fetchWithCache(API_BASE_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch todos');
  }
  const todos: Todo[] = await response.json();
  return todos;
});

export const fetchTodoById = createAsyncThunk('todos/fetchTodoById', async (id: string) => {
  const response = await fetchWithCache(`${API_BASE_URL}/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch todo');
  }
  const todo: Todo = await response.json();
  return todo;
});

export const createTodo = createAsyncThunk('todos/createTodo', async (todoData: CreateTodoRequest) => {
  const response = await fetchWithTimeout(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(todoData),
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to create todo');
  }
  
  const newTodo: Todo = await response.json();
  return newTodo;
});

export const updateTodo = createAsyncThunk('todos/updateTodo', async ({ id, updates }: { id: string; updates: UpdateTodoRequest }) => {
  const response = await fetchWithTimeout(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to update todo');
  }
  
  const updatedTodo: Todo = await response.json();
  return updatedTodo;
});

export const deleteTodo = createAsyncThunk('todos/deleteTodo', async (id: string) => {
  const response = await fetchWithTimeout(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to delete todo');
  }
  
  return id;
});

export const fetchTodosByCategory = createAsyncThunk('todos/fetchTodosByCategory', async (categoryId: string) => {
  const response = await fetchWithCache(`${API_BASE_URL}/category/${categoryId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch todos by category');
  }
  const todos: Todo[] = await response.json();
  return todos;
});

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTodos.fulfilled, (state, action: PayloadAction<Todo[]>) => {
        state.status = 'succeeded';
        state.todos = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch todos';
      })
      .addCase(fetchTodoById.fulfilled, (state, action: PayloadAction<Todo>) => {
        const index = state.todos.findIndex((todo: Todo) => todo.id === action.payload.id);
        if (index !== -1) {
          state.todos[index] = action.payload;
        } else {
          state.todos.push(action.payload);
        }
      })
      .addCase(createTodo.fulfilled, (state, action: PayloadAction<Todo>) => {
        state.todos.push(action.payload);
      })
      .addCase(createTodo.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to create todo';
      })
      .addCase(updateTodo.fulfilled, (state, action: PayloadAction<Todo>) => {
        const index = state.todos.findIndex((todo: Todo) => todo.id === action.payload.id);
        if (index !== -1) {
          state.todos[index] = action.payload;
        }
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to update todo';
      })
      .addCase(deleteTodo.fulfilled, (state, action: PayloadAction<string>) => {
        state.todos = state.todos.filter((todo: Todo) => todo.id !== action.payload);
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to delete todo';
      })
      .addCase(fetchTodosByCategory.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTodosByCategory.fulfilled, (state, action: PayloadAction<Todo[]>) => {
        state.status = 'succeeded';
        state.todos = action.payload;
      })
      .addCase(fetchTodosByCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch todos by category';
      });
  },
});

export const { clearError } = todosSlice.actions;
export default todosSlice.reducer;