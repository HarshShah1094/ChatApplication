"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useChat } from "../context/ChatContext"
import Sidebar from "../components/Sidebar"
import ChatWindow from "../components/ChatWindow"
import "../styles/chat.css"

export default function ChatPage() {
  const { user, logout } = useAuth()
  const { activeConversation } = useChat()
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <div className="chat-page">
      <Sidebar
        user={user}
        onLogout={handleLogout}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      <ChatWindow user={user} onMobileMenuToggle={() => setIsMobileMenuOpen(false)} />
    </div>
  )
}
