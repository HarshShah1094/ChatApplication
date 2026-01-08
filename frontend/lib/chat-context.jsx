"use client"

import { createContext, useState, useContext, useEffect } from "react"
import axios from "axios"

const ChatContext = createContext(null)

export function ChatProvider({ children }) {
  const [conversations, setConversations] = useState([])
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [messages, setMessages] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null

  useEffect(() => {
    if (token) {
      fetchConversations()
      fetchUsers()
    }
  }, [token])

  const fetchConversations = async () => {
    try {
      setLoading(true)
  const response = await axios.get("/conversations", {
        headers: { Authorization: `Bearer ${token}` },
      })
      setConversations(response.data)
    } catch (err) {
      setError("Failed to fetch conversations")
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
  const response = await axios.get("/users", {
        headers: { Authorization: `Bearer ${token}` },
      })
      setUsers(response.data)
    } catch (err) {
      console.error("Failed to fetch users")
    }
  }

  const fetchMessages = async (conversationId) => {
    try {
  const response = await axios.get(`/conversations/${conversationId}/messages`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setMessages(response.data)
    } catch (err) {
      setError("Failed to fetch messages")
    }
  }

  const sendMessage = async (conversationId, content) => {
    try {
      const response = await axios.post(
  `/conversations/${conversationId}/messages`,
        { content },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      setMessages([...messages, response.data])
      return response.data
    } catch (err) {
      setError("Failed to send message")
      throw err
    }
  }

  const startConversation = async (userId) => {
    try {
      const response = await axios.post(
  "/conversations",
        { participantId: userId },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      setConversations([...conversations, response.data])
      setSelectedConversation(response.data)
      return response.data
    } catch (err) {
      setError("Failed to start conversation")
      throw err
    }
  }

  return (
    <ChatContext.Provider
      value={{
        conversations,
        selectedConversation,
        setSelectedConversation,
        messages,
        users,
        loading,
        error,
        fetchMessages,
        sendMessage,
        startConversation,
        fetchConversations,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error("useChat must be used within ChatProvider")
  }
  return context
}
