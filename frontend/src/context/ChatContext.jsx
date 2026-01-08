"use client"

import { createContext, useState, useContext, useEffect } from "react"
import io from "socket.io-client"
import { useAuth } from "./AuthContext"

const ChatContext = createContext(null)

let socket = null
let currentRoom = null

export function ChatProvider({ children }) {
  const { user } = useAuth()
  const [conversations, setConversations] = useState([])
  const [activeConversation, setActiveConversation] = useState(null)
  const [messages, setMessages] = useState(new Map()) // conversationId -> messages array
  const [users, setUsers] = useState([])
  const [socketConnected, setSocketConnected] = useState(false)
  const [token, setToken] = useState(sessionStorage.getItem("token"))

  useEffect(() => {
    // Disconnect existing socket if token changed or no token
    if (socket) {
      socket.disconnect()
      socket = null
      setSocketConnected(false)
    }

    if (token) {
      socket = io("http://localhost:5000", {
        auth: { token },
      })

      socket.on("connect", () => {
        setSocketConnected(true)
      })

      socket.on("disconnect", () => {
        setSocketConnected(false)
      })

      socket.on("receive_message", (message) => {
        addMessageToConversation(message.conversationId, message)
        // Update the conversation's lastMessage in the conversations list
        setConversations(prev => prev.map(conv =>
          conv._id === message.conversationId
            ? { ...conv, lastMessage: message }
            : conv
        ))
      })
    }

    return () => {
      // Disconnect socket on unmount
      if (socket) {
        socket.disconnect()
        socket = null
        setSocketConnected(false)
      }
    }
  }, [token])

  const joinRoom = (conversationId) => {
    if (socket?.connected) {
      if (currentRoom) {
        socket.emit("leave_room", currentRoom)
      }
      socket.emit("join_room", conversationId)
      currentRoom = conversationId
    }
  }

  const addMessage = (message) => {
    setMessages((prev) => [...prev, message])
  }

  const updateConversations = (newConversations) => {
    setConversations(newConversations)
  }

  const updateUsers = (newUsers) => {
    setUsers(newUsers)
  }

  const setMessagesForConversation = (conversationId, messages) => {
    setMessages(prev => new Map(prev).set(conversationId, messages))
  }

  const addMessageToConversation = (conversationId, message) => {
    setMessages(prev => {
      const newMap = new Map(prev)
      const currentMessages = newMap.get(conversationId) || []
      newMap.set(conversationId, [...currentMessages, message])
      return newMap
    })
  }

  const getMessagesForConversation = (conversationId) => {
    return messages.get(conversationId) || []
  }

  return (
    <ChatContext.Provider
      value={{
        conversations,
        setConversations,
        activeConversation,
        setActiveConversation,
        messages,
        setMessagesForConversation,
        addMessageToConversation,
        getMessagesForConversation,
        users,
        setUsers,
        updateConversations,
        updateUsers,
        socket,
        socketConnected,
        joinRoom,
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
