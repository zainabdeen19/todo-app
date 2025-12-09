import { Request, Response } from 'express';
import db from '../database';
import { CreateTodoRequest, UpdateTodoRequest } from '../types';

export const getAllTodos = (req: Request, res: Response): void => {
  try {
    const todos = db.getAllTodos();
    res.status(200).json(todos);
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
export const getTodoById = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const todo = db.getTodoById(id);

    if (!todo) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }

    res.status(200).json(todo);
  } catch (error) {
    console.error('Error fetching todo:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createTodo = (req: Request, res: Response): void => {
  try {
    const { title, description, dueDate, categoryId } = req.body as CreateTodoRequest;
    const category = db.getCategoryById(categoryId);
    if (!category) {
      res.status(400).json({ error: 'Category not found' });
      return;
    }

    const newTodo = db.createTodo({
      title,
      description,
      dueDate,
      categoryId,
      completed: false
    });

    res.status(201).json(newTodo);
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateTodo = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const updates = req.body as UpdateTodoRequest;
    const existingTodo = db.getTodoById(id);
    if (!existingTodo) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }
    if (updates.categoryId) {
      const category = db.getCategoryById(updates.categoryId);
      if (!category) {
        res.status(400).json({ error: 'Category not found' });
        return;
      }
    }

    const updatedTodo = db.updateTodo(id, updates);
    if (!updatedTodo) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }

    res.status(200).json(updatedTodo);
  } catch (error) {
    console.error('Error updating todo:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
export const deleteTodo = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;

    const deleted = db.deleteTodo(id);
    if (!deleted) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting todo:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getTodosByCategory = (req: Request, res: Response): void => {
  try {
    const { categoryId } = req.params;
    const category = db.getCategoryById(categoryId);
    if (!category) {
      res.status(404).json({ error: 'Category not found' });
      return;
    }

    const todos = db.getAllTodos().filter(todo => todo.categoryId === categoryId);
    res.status(200).json(todos);
  } catch (error) {
    console.error('Error fetching todos by category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};