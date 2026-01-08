"use client"

export default function Message({ message }) {
  const isOwn = message.isOwn || message.senderId === "currentUserId"

  return (
    <div className={`flex gap-2 ${isOwn ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm leading-relaxed break-words ${
          isOwn
            ? "bg-primary text-primary-foreground rounded-br-none"
            : "bg-secondary text-foreground rounded-bl-none border border-border"
        }`}
      >
        <p>{message.content}</p>
        <p className={`text-xs mt-1.5 opacity-70`}>
          {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>
    </div>
  )
}
