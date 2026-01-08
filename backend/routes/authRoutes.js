import express from 'express';
import { register, login, logout, me, getUser } from '../controllers/index.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected route example (if you want to require auth for logout or profile)
router.post('/logout', protect, logout);
router.get('/me', protect, me);
router.get('/getUser', protect, getUser);

export default router;
