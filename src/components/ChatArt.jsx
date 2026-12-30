import { text } from '../content.js'

export function ChatArt({ lang }) {
  const [question, reply] = text[lang].chat
  return (
    <div className="chat-art" aria-hidden="true">
      <div className="chat-window">
        <strong>● &nbsp; WhatsApp</strong>
        <div className="bubble">{question}</div>
        <div className="bubble reply">{reply}</div>
      </div>
    </div>
  )
}
