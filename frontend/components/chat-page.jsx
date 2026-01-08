"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import Sidebar from "./sidebar"
import ChatWindow from "./chat-window"

export default function ChatPage({ onLogout }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    onLogout()
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        user={user}
        onLogout={handleLogout}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      <ChatWindow onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
    </div>
  )
}
