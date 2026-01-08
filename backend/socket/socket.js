import { Server } from "socket.io";
import jwt from 'jsonwebtoken';
import Message from '../models/message.js';
import Conversation from '../models/conversation.js';

const setupSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  const onlineUsers = new Map();

  io.on("connection", (socket) => {
    console.log("A user connected", socket.id);

    // Authenticate user from token
    const token = socket.handshake.auth.token;
    if (!token) {
      socket.disconnect();
      return;
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.userId;
    } catch (error) {
      socket.disconnect();
      return;
    }

    socket.on("user_online", (userId) => {
      onlineUsers.set(userId, socket.id);
      io.emit("online_users", Array.from(onlineUsers.keys()));
    });

    // allow clients to explicitly mark themselves offline (optional)
    socket.on("user_offline", (userId) => {
      if (onlineUsers.has(userId)) {
        onlineUsers.delete(userId);
        io.emit("online_users", Array.from(onlineUsers.keys()));
      }
    });

    socket.on("join_room", (conversationId) => {
      socket.join(conversationId);
    });

    socket.on("leave_room", (conversationId) => {
      socket.leave(conversationId);
    });

    socket.on("send_message", async (messageData) => {
      try {
        // Find the message that was already saved via POST
        const message = await Message.findOne({
          senderId: socket.userId,
          conversationId: messageData.conversationId,
          text: messageData.content
        }).populate('senderId', 'name email').sort({ createdAt: -1 });

        if (message) {
          // Broadcast the message to all participants in the room except sender
          socket.to(messageData.conversationId).emit("receive_message", message);
        } else {
          socket.emit("message_error", { error: "Message not found" });
        }
      } catch (error) {
        console.error("Error emitting message:", error);
        socket.emit("message_error", { error: "Failed to send message" });
      }
    });

    socket.on("disconnect", () => {
      console.log("A user disconnected", socket.id);

      for (const [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId);
          // broadcast the updated online user list
          io.emit("online_users", Array.from(onlineUsers.keys()));
          break;
        }
      }
    });
  });

  return io;
};

export default setupSocket;
