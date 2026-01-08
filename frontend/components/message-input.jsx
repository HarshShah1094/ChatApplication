"use client"

import { useState } from "react"

export default function MessageInput({ onSendMessage, disabled }) {
  const [content, setContent] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (content.trim()) {
      onSendMessage(content)
      setContent("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-border p-4 flex gap-3 bg-card">
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type a message..."
        disabled={disabled}
        className="flex-1 px-4 py-2.5 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary placeholder-muted-foreground text-sm"
      />
      <button
        type="submit"
        disabled={disabled || !content.trim()}
        className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium text-sm"
      >
        Send
      </button>
    </form>
  )
}
