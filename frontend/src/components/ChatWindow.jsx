"use client"

import { useState, useEffect, useRef } from "react"
import { useChat } from "../context/ChatContext"
import axios from "axios"
import MessageList from "./MessageList"
import MessageInput from "./MessageInput"
import "../styles/chat-window.css"

export default function ChatWindow({ user, onMobileMenuToggle }) {
  const { activeConversation, setMessagesForConversation, addMessageToConversation, getMessagesForConversation, socket, joinRoom } = useChat()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (!activeConversation) return

    fetchMessages()
    joinRoom(activeConversation._id)

    return () => {
      // Do not disconnect socket here to keep it persistent
    }
  }, [activeConversation])

  useEffect(() => {
    scrollToBottom()
  }, [getMessagesForConversation(activeConversation?._id)])

  const fetchMessages = async () => {
    try {
      setLoading(true)
      const token = sessionStorage.getItem("token")
      const response = await axios.get(`/messages/${activeConversation._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setMessagesForConversation(activeConversation._id, response.data || [])
      setError(null)
    } catch (err) {
      setError("Failed to load messages")
      console.error("Error fetching messages:", err)
    } finally {
      setLoading(false)
    }
  }



  const handleSendMessage = async (content) => {
    if (!activeConversation) return

    // 1. Add message to local state (UI)
    const tempId = Date.now().toString()
    const tempMessage = {
      _id: tempId, // temporary ID
      tempId: tempId, // for replacement
      senderId: user,
      conversationId: activeConversation._id,
      text: content,
      createdAt: new Date(),
    }
    addMessageToConversation(activeConversation._id, tempMessage)

    try {
      // 2. Call POST /messages
      const token = sessionStorage.getItem("token")
      const response = await axios.post("/messages", {
        conversationId: activeConversation._id,
        text: content,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      })

      // Update the temporary message with the real one from server
      const currentMessages = getMessagesForConversation(activeConversation._id)
      const updatedMessages = currentMessages.map(msg =>
        msg.tempId === tempMessage.tempId ? response.data : msg
      )
      setMessagesForConversation(activeConversation._id, updatedMessages)

      // 3. Emit socket event
      if (socket?.connected) {
        socket.emit("send_message", {
          conversationId: activeConversation._id,
          content,
        })
      }
    } catch (error) {
      console.error("Failed to send message:", error)
      // Remove the temporary message on error
      const currentMessages = getMessagesForConversation(activeConversation._id)
      const filteredMessages = currentMessages.filter(msg => msg._id !== tempMessage._id)
      setMessagesForConversation(activeConversation._id, filteredMessages)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  if (!activeConversation) {
    return (
      <div className="chat-window empty">
        <div className="empty-state">
          <h2>No conversation selected</h2>
          <p>Select a conversation or search for a user to start chatting</p>
          <button className="mobile-menu-btn" onClick={onMobileMenuToggle}>
            ☰ Open Menu
          </button>
        </div>
      </div>
    )
  }

  const otherUser = activeConversation.participants.find((p) => p._id !== user?._id)

  return (
    <div className="chat-window">
      <div className="chat-header">
        <button className="mobile-menu-btn" onClick={onMobileMenuToggle}>
          ☰
        </button>
        <div className="chat-header-info">
          <h2 className="chat-title">{otherUser?.name}</h2>
          <p className="chat-status">Online</p>
        </div>
      </div>

      <div className="chat-body">
        {error && <div className="error-message">{error}</div>}
        {loading && <div className="loading-message">Loading messages...</div>}
        <MessageList messages={getMessagesForConversation(activeConversation._id) || []} currentUser={user} />
        <div ref={messagesEndRef} />
      </div>

      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  )
}
