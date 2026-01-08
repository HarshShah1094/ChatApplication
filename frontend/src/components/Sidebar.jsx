"use client"

import { useState, useEffect } from "react"
import { useChat } from "../context/ChatContext"
import axios from "axios"
import "../styles/sidebar.css"

export default function Sidebar({ user, onLogout, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const { conversations, setConversations, setActiveConversation, users, setUsers, activeConversation } = useChat()
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)
  const [selectedUserId, setSelectedUserId] = useState(null)

  useEffect(() => {
    fetchConversations()
    fetchUsers()
  }, [])

  const fetchConversations = async () => {
    try {
      const token = sessionStorage.getItem("token")
  const response = await axios.get("/conversations", {
        headers: { Authorization: `Bearer ${token}` },
      })
      setConversations(response.data.conversations || [])
    } catch (error) {
      console.error("Failed to fetch conversations:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const token = sessionStorage.getItem("token")
  const response = await axios.get("/users", {
        headers: { Authorization: `Bearer ${token}` },
      })
      setUsers(response.data.users || [])
    } catch (error) {
      console.error("Failed to fetch users:", error)
    }
  }

  const handleUserSelect = async (selectedUser) => {
    try {
      const token = sessionStorage.getItem("token")
      const response = await axios.post(
  "/conversations",
        { receiverId: selectedUser._id },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      setActiveConversation(response.data.conversation)
      setSelectedUserId(selectedUser._id)
      setIsMobileMenuOpen(false)
    } catch (error) {
      console.error("Failed to create conversation:", error)
    }
  }

  const filteredUsers = users.filter(
    (u) => u.name.toLowerCase().includes(searchQuery.toLowerCase()) && u._id !== user?._id,
  )

  return (
    <div className={`sidebar ${isMobileMenuOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <h1 className="sidebar-title">Messenger</h1>
        <button className="sidebar-menu-close" onClick={() => setIsMobileMenuOpen(false)}>
          ✕
        </button>
      </div>

      <div className="sidebar-user-info">
        <div className="user-avatar">{user?.name?.[0]?.toUpperCase()}</div>
        <div className="user-details">
          <p className="user-name">{user?.name}</p>
          <p className="user-email">{user?.email}</p>
        </div>
        <button className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </div>

      <div className="sidebar-search">
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="sidebar-content">
        <div className="users-section">
          <h3 className="section-title">Users ({filteredUsers.length})</h3>
          <div className="users-list">
            {filteredUsers.length === 0 ? (
              <p className="empty-text">No users found</p>
            ) : (
              filteredUsers.map((u) => (
                <button key={u._id} onClick={() => handleUserSelect(u)} className={`user-item ${selectedUserId === u._id ? 'selected' : ''}`}>
                  <div className="user-item-avatar">{u.name[0].toUpperCase()}</div>
                  <div className="user-item-info">
                    <p className="user-item-name">{u.name}</p>
                    <p className="user-item-email">{u.email}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="conversations-section">
          <h3 className="section-title">Conversations</h3>
          {loading ? (
            <p className="loading-text">Loading conversations...</p>
          ) : conversations.length === 0 ? (
            <p className="empty-text">No conversations yet. Click on a user above to start chatting!</p>
          ) : (
            <div className="conversations-list">
              {conversations.map((conv) => {
                const otherParticipant = conv.participants.find(p => p._id !== user?._id)
                return (
                  <button
                    key={conv._id}
                    onClick={() => {
                      setActiveConversation(conv)
                      setIsMobileMenuOpen(false)
                    }}
                    className={`conversation-item ${activeConversation?._id === conv._id ? 'selected' : ''}`}
                  >
                    <div className="conversation-avatar">{otherParticipant?.name[0]?.toUpperCase()}</div>
                    <div className="conversation-info">
                      <p className="conversation-name">{otherParticipant?.name}</p>
                      <p className="conversation-preview">{conv.lastMessage?.text || "No messages yet"}</p>
                    </div>
                    {conv.unreadCount > 0 && <span className="unread-badge">{conv.unreadCount}</span>}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
