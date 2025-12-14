import express from 'express';
import {
  authUser,
  registerUser,
  logoutUser,
  getUserProfile,
  updateUserProfile,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// REGISTER a new user
router.post('/register', registerUser);

// LOGIN user
router.post('/login', authUser);

// LOGOUT user
router.post('/logout', logoutUser);

// USER PROFILE routes (protected)
router
  .route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

export default router;
