import express from "express";
import { sendMessage, getMessagesByConversation } from "../controllers/index.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, sendMessage);

router.get("/:conversationId", protect, getMessagesByConversation);

export default router;