import { Volume2, VolumeX } from "lucide-react";
import MarkdownText from "./MarkdownText";

export default function ChatBubble({
  message,
  onListen,
  onStopVoice,
  listenLabel,
  stopLabel
}) {
  const isAI = message.role === "ai";

  return (
    <div className={`chat-row ${isAI ? "ai-row" : "user-row"}`}>
      <div className={`chat-bubble ${isAI ? "ai-bubble" : "user-bubble"}`}>
        <MarkdownText text={message.text} />
        {isAI && (
          <div className="chat-actions">
            <button
              type="button"
              className="listen-chip"
              onClick={() => onListen(message.text)}
            >
              <Volume2 size={14} /> {listenLabel}
            </button>
            <button
              type="button"
              className="listen-chip stop-chip"
              onClick={onStopVoice}
            >
              <VolumeX size={14} /> {stopLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
