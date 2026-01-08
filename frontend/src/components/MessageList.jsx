import Message from "./Message"
import "../styles/message-list.css"

export default function MessageList({ messages, currentUser }) {
  if (messages.length === 0) {
    return (
      <div className="messages-empty">
        <p>No messages yet. Start the conversation!</p>
      </div>
    )
  }

  return (
    <div className="messages-container">
      {messages.map((message, index) => {
        const senderId = message.sender || message.senderId?._id?.toString() || message.senderId
        return <Message key={message._id || index} message={message} isOwn={senderId === currentUser?._id} />
      })}
    </div>
  )
}
