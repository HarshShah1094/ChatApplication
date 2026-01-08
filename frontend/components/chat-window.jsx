"use client"

import { useState, useEffect } from "react"
import { useChat } from "@/lib/chat-context"
import MessageList from "./message-list"
import MessageInput from "./message-input"

export default function ChatWindow({ onMobileMenuToggle }) {
  const { selectedConversation, messages, fetchMessages, sendMessage, loading } = useChat()
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation.id)
    }
  }, [selectedConversation, fetchMessages])

  const handleSendMessage = async (content) => {
    if (!selectedConversation) return

    setSending(true)
    try {
      await sendMessage(selectedConversation.id, content)
    } catch (err) {
      console.error("Failed to send message")
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="flex-1 flex flex-col bg-card h-screen">
      {/* Header */}
      <div className="border-b border-border p-4 flex items-center justify-between bg-card">
        <div className="flex items-center gap-3">
          <button
            onClick={onMobileMenuToggle}
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <span className="text-xl">☰</span>
          </button>
          <div>
            <h2 className="font-semibold text-foreground">
              {selectedConversation?.participantName || "Select a chat"}
            </h2>
            {selectedConversation && (
              <p className="text-xs text-muted-foreground mt-0.5">
                {selectedConversation.isOnline ? "🟢 Online" : "⚫ Offline"}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      {selectedConversation ? (
        <>
          <MessageList messages={messages} loading={loading} />
          <MessageInput onSendMessage={handleSendMessage} disabled={sending} />
        </>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-3">
          <div className="text-4xl">💬</div>
          <p className="text-center">Select a conversation to start messaging</p>
        </div>
      )}
    </div>
  )
}
