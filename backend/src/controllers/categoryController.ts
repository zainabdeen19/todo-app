import { Request, Response } from 'express';
import db from '../database';
import { CreateCategoryRequest } from '../types';


export const getAllCategories = (req: Request, res: Response): void => {
  try {
    const categories = db.getAllCategories();
    res.status(200).json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


export const getCategoryById = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const category = db.getCategoryById(id);

    if (!category) {
      res.status(404).json({ error: 'Category not found' });
      return;
    }

    res.status(200).json(category);
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


export const createCategory = (req: Request, res: Response): void => {
  try {
    const { name } = req.body as CreateCategoryRequest;

    const newCategory = db.createCategory({ name });
    res.status(201).json(newCategory);
  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


export const updateCategory = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const { name } = req.body as Partial<CreateCategoryRequest>;

    if (!name) {
      res.status(400).json({ error: 'Name is required' });
      return;
    }

    const updatedCategory = db.updateCategory(id, { name });
    if (!updatedCategory) {
      res.status(404).json({ error: 'Category not found' });
      return;
    }

    res.status(200).json(updatedCategory);
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


export const deleteCategory = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const todosInCategory = db.getAllTodos().filter(todo => todo.categoryId === id);
    if (todosInCategory.length > 0) {
      res.status(400).json({ error: 'Cannot delete category with existing todos' });
      return;
    }

    const deleted = db.deleteCategory(id);
    if (!deleted) {
      res.status(404).json({ error: 'Category not found' });
      return;
    }

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};