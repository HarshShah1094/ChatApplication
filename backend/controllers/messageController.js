import mongoose from "mongoose";
import message from "../models/message.js";
import conversation from "../models/conversation.js";

export const sendMessage = async (req,res) => {
    try{
        const { conversationId, text} = req.body;

        if(!conversationId || !text) {
            return res.status(400).json({message: "Conversation ID and text required"});
        }

        // Validate conversationId format
        if (!mongoose.Types.ObjectId.isValid(conversationId)) {
            return res.status(400).json({ message: "Invalid conversation ID format" });
        }

        // Validate senderId (req.userId should be set by auth middleware)
        if (!req.userId || !mongoose.Types.ObjectId.isValid(req.userId)) {
            return res.status(401).json({ message: "Invalid user authentication" });
        }

        const newMessage = await message.create({
            senderId: new mongoose.Types.ObjectId(req.userId),
            conversationId: new mongoose.Types.ObjectId(conversationId),
            text,
        });

        await conversation.findByIdAndUpdate(
            new mongoose.Types.ObjectId(conversationId), 
            {
                lastMessage: newMessage._id,
                updatedAt: new Date(),
            }
        );

        const populatedMessage = await newMessage.populate(
            "senderId",
            "name email"
        );

        // Add sender field for alignment logic
        populatedMessage.sender = populatedMessage.senderId._id;

        res.status(201).json(populatedMessage);
    } catch (error){
        res.status(500).json({
            message: "Failed to send message",
            error: error.message,
        });
    }
};

export const getMessagesByConversation = async (req, res) => {
    try {
        const { conversationId } = req.params;

        if (!conversationId) {
            return res.status(400).json({ message: "Conversation ID is required" });
        }

        // Validate and convert conversationId to ObjectId
        if (!mongoose.Types.ObjectId.isValid(conversationId)) {
            return res.status(400).json({ message: "Invalid conversation ID format" });
        }

        const messages = await message.find({
            conversationId: new mongoose.Types.ObjectId(conversationId)
        })
            .populate("senderId", "name email")
            .sort({ createdAt: 1 }); // oldest to newest

        // Add sender field for alignment logic to each message
        const messagesWithSender = messages.map(msg => ({
            ...msg.toObject(),
            sender: msg.senderId._id
        }));

        res.status(200).json(messagesWithSender);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get messages by conversation",
            error: error.message,
        });
    }
};

