import Conversation from '../models/conversation.js';

// Create a new conversation
export const createConversation = async (req, res) => {
    try {
        const {receiverId} = req.body;

        if (!receiverId) {
            return res.status(400).json({ message: 'Receiver ID is required' });
        }

        const existingConversation = await Conversation.findOne({
            participants: { $all: [req.userId, receiverId] },
        }).populate('participants', 'name email');

        if (existingConversation) {
            return res.status(200).json({ conversation: existingConversation });
        }

        const newConversation = await Conversation.create({
            participants: [req.userId, receiverId],
        });

        newConversation = await newConversation.populate('participants', 'name email');

        res.status(201).json({ conversation: newConversation });
    } catch (error) {
        res.status(500).json({ 
            message: 'Failed to create conversation',
            error: error.message });
    }
};

// Get all conversations for a user
export const getUserConversations = async (req, res) => {
    try {
        const conversations = await Conversation.find({
            participants: req.userId,
        }).populate('participants', 'name email')
        .populate('lastMessage')
        .sort({ lastMessageAt: -1 });

        res.status(200).json({ conversations });
    } catch (error) {
        res.status(500).json({ 
            message: 'Failed to get conversations',
            error: error.message 
        });
    }
};

// Get a conversation by id
export const getConversationById = async (req, res) => {
    try {
        const conversation = await Conversation.findById(req.params.id)
        .populate('participants', 'name email')
        .populate('lastMessage');

        if (!conversation) {
            return res.status(404).json({ message: 'Conversation not found' });
        }

        if(!conversation.participants.some(
            (p) => p._id.toString() === req.userId.toString()
        )) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        res.status(200).json({ conversation });
    } catch (error) {
        res.status(500).json({ message: 'Failed to get conversation', error: error.message });
    }
};


