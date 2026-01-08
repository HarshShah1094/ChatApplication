import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { 
    createConversation, 
    getUserConversations, 
    getConversationById
} from '../controllers/index.js';

const router = express.Router();

// Create a new conversation
router.post('/', protect, createConversation);

// Get all conversations for the authenticated user
router.get('/', protect, getUserConversations);

// Get a conversation by ID
router.get('/:id', protect, getConversationById);

export default router;
