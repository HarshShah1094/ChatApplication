import express from 'express';
import { getUser, searchUsers, getUserById } from '../controllers/index.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getUser);
router.get('/search', protect, searchUsers);
router.get('/:id', protect, getUserById);

export default router;