"use client"

import { useEffect, useRef } from "react"
import Message from "./message"

export default function MessageList({ messages, loading }) {
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
      {loading && <div className="text-center text-muted-foreground text-sm py-8">Loading messages...</div>}
      {messages.length === 0 && !loading && (
        <div className="text-center text-muted-foreground text-sm py-12">
          <div className="text-3xl mb-2">👋</div>
          No messages yet. Start the conversation!
        </div>
      )}
      {messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
      <div ref={endRef} />
    </div>
  )
}
