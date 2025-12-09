import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Category, CreateCategoryRequest } from '../../types';


const API_BASE_URL = '/api/categories';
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

interface CategoriesState {
  categories: Category[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: CategoriesState = {
  categories: [],
  status: 'idle',
  error: null,
};
export const fetchCategories = createAsyncThunk('categories/fetchCategories', async () => {
  const response = await fetchWithCache(API_BASE_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  const categories: Category[] = await response.json();
  return categories;
});

export const fetchCategoryById = createAsyncThunk('categories/fetchCategoryById', async (id: string) => {
  const response = await fetchWithCache(`${API_BASE_URL}/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch category');
  }
  const category: Category = await response.json();
  return category;
});

export const createCategory = createAsyncThunk('categories/createCategory', async (categoryData: CreateCategoryRequest) => {
  const response = await fetchWithTimeout(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(categoryData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to create category');
  }

  const newCategory: Category = await response.json();
  return newCategory;
});

export const updateCategory = createAsyncThunk('categories/updateCategory', async ({ id, name }: { id: string; name: string }) => {
  const response = await fetchWithTimeout(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to update category');
  }

  const updatedCategory: Category = await response.json();
  return updatedCategory;
});


export const deleteCategory = createAsyncThunk('categories/deleteCategory', async (id: string) => {
  const response = await fetchWithTimeout(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to delete category');
  }

  return id;
});

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCategories.fulfilled, (state, action: PayloadAction<Category[]>) => {
        state.status = 'succeeded';
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch categories';
      })
      .addCase(fetchCategoryById.fulfilled, (state, action: PayloadAction<Category>) => {
        const index = state.categories.findIndex((category: Category) => category.id === action.payload.id);
        if (index !== -1) {
          state.categories[index] = action.payload;
        } else {
          state.categories.push(action.payload);
        }
      })
      .addCase(createCategory.fulfilled, (state, action: PayloadAction<Category>) => {
        state.categories.push(action.payload);
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to create category';
      })
      .addCase(updateCategory.fulfilled, (state, action: PayloadAction<Category>) => {
        const index = state.categories.findIndex((category: Category) => category.id === action.payload.id);
        if (index !== -1) {
          state.categories[index] = action.payload;
        }
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to update category';
      })
      .addCase(deleteCategory.fulfilled, (state, action: PayloadAction<string>) => {
        state.categories = state.categories.filter((category: Category) => category.id !== action.payload);
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to delete category';
      });
  },
});

export const { clearError } = categoriesSlice.actions;
export default categoriesSlice.reducer;