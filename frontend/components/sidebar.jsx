"use client"

import { useState } from "react"
import { useChat } from "@/lib/chat-context"
import { useAuth } from "@/lib/auth-context"

export default function Sidebar({ user, onLogout, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const { conversations, selectedConversation, setSelectedConversation, startConversation, users } = useChat()
  const [searchQuery, setSearchQuery] = useState("")
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
    onLogout()
  }

  const filteredUsers = users.filter(
    (u) => u.id !== user?.id && u.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <>
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <div
        className={`${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 fixed md:relative w-64 h-screen bg-card border-r border-border flex flex-col transition-transform z-40`}
      >
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-foreground">Chats</h1>
            <button
              onClick={handleLogout}
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Exit
            </button>
          </div>
          <p className="text-sm text-muted-foreground">
            Welcome, <span className="font-semibold text-foreground">{user?.name}</span>
          </p>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-border">
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          />
        </div>

        {/* Conversations & Users */}
        <div className="flex-1 overflow-y-auto">
          {/* Current Conversations */}
          {conversations.length > 0 && (
            <div>
              <div className="px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Conversations
              </div>
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => {
                    setSelectedConversation(conv)
                    setIsMobileMenuOpen(false)
                  }}
                  className={`w-full text-left px-4 py-3 border-b border-border hover:bg-secondary transition-colors ${
                    selectedConversation?.id === conv.id ? "bg-secondary border-l-4 border-l-primary" : ""
                  }`}
                >
                  <div className="font-semibold text-foreground text-sm">{conv.participantName || "User"}</div>
                  <div className="text-xs text-muted-foreground truncate mt-0.5">
                    {conv.lastMessage || "No messages yet"}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Available Users */}
          {searchQuery && filteredUsers.length > 0 && (
            <div>
              <div className="px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Users</div>
              {filteredUsers.map((u) => (
                <button
                  key={u.id}
                  onClick={async () => {
                    await startConversation(u.id)
                    setSearchQuery("")
                    setIsMobileMenuOpen(false)
                  }}
                  className="w-full text-left px-4 py-3 border-b border-border hover:bg-secondary transition-colors"
                >
                  <div className="font-semibold text-foreground text-sm">{u.username}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{u.email}</div>
                </button>
              ))}
            </div>
          )}

          {/* Empty state */}
          {conversations.length === 0 && !searchQuery && (
            <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
              No conversations yet
            </div>
          )}
        </div>
      </div>
    </>
  )
}
