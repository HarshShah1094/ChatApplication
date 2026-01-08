import "../styles/message.css"

export default function Message({ message, isOwn }) {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className={`message ${isOwn ? "own" : "other"}`}>
      <div className="message-bubble">
        <p className="message-content">{message.text}</p>
        <span className="message-time">{formatTime(message.createdAt)}</span>
      </div>
    </div>
  )
}
