import express from 'express';
const router = express.Router();

import { protect } from '../middleware/authMiddleware.js';
import { createTask, getTasks, getTask, updateTask, deleteTask } from '../controllers/taskController.js';

// Protect all routes below
router.use(protect);

// Task routes
router.post('/', createTask);
router.get('/', getTasks);
router.get('/:id', getTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;

