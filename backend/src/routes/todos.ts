import { Router } from 'express';
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  getTodosByCategory
} from '../controllers/todoController';
import { validateCreateTodo, validateUpdateTodo } from '../middleware/validation';

const router = Router();

router.get('/', getAllTodos);
router.get('/:id', getTodoById);
router.post('/', validateCreateTodo, createTodo);
router.put('/:id', validateUpdateTodo, updateTodo);
router.delete('/:id', deleteTodo);
router.get('/category/:categoryId', getTodosByCategory);

export default router;