import { Request, Response, NextFunction } from 'express';
import { CreateTodoRequest, UpdateTodoRequest, CreateCategoryRequest } from '../types';

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}
export const validateCreateTodo = (req: Request, res: Response, next: NextFunction): void => {
  const { title, description, dueDate, categoryId } = req.body as CreateTodoRequest;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    res.status(400).json({ error: 'Title is required and must be a non-empty string' });
    return;
  }

  if (description && typeof description !== 'string') {
    res.status(400).json({ error: 'Description must be a string' });
    return;
  }

  if (!dueDate || typeof dueDate !== 'string' || isNaN(Date.parse(dueDate))) {
    res.status(400).json({ error: 'Valid due date is required' });
    return;
  }

  if (!categoryId || typeof categoryId !== 'string') {
    res.status(400).json({ error: 'Category ID is required' });
    return;
  }

  next();
};

export const validateUpdateTodo = (req: Request, res: Response, next: NextFunction): void => {
  const updates = req.body as UpdateTodoRequest;

  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: 'At least one field must be provided for update' });
    return;
  }

  if (updates.title !== undefined && (typeof updates.title !== 'string' || updates.title.trim().length === 0)) {
    res.status(400).json({ error: 'Title must be a non-empty string' });
    return;
  }

  if (updates.description !== undefined && typeof updates.description !== 'string') {
    res.status(400).json({ error: 'Description must be a string' });
    return;
  }

  if (updates.dueDate !== undefined && (typeof updates.dueDate !== 'string' || isNaN(Date.parse(updates.dueDate)))) {
    res.status(400).json({ error: 'Due date must be a valid date string' });
    return;
  }

  if (updates.categoryId !== undefined && typeof updates.categoryId !== 'string') {
    res.status(400).json({ error: 'Category ID must be a string' });
    return;
  }

  if (updates.completed !== undefined && typeof updates.completed !== 'boolean') {
    res.status(400).json({ error: 'Completed must be a boolean' });
    return;
  }

  next();
};

export const validateCreateCategory = (req: Request, res: Response, next: NextFunction): void => {
  const { name } = req.body as CreateCategoryRequest;

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    res.status(400).json({ error: 'Name is required and must be a non-empty string' });
    return;
  }

  next();
};