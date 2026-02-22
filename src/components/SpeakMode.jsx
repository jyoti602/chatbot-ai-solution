import { useEffect, useRef, useState } from "react";
import { Mic } from "lucide-react";
import ChatBubble from "./ChatBubble";
import SchemeCard from "./SchemeCard";

const getRecognitionAPI = () =>
  window.SpeechRecognition || window.webkitSpeechRecognition || null;

export default function SpeakMode({
  chatMessages,
  isListening,
  isSpeaking,
  isThinking,
  speechCooldownUntil,
  onToggleMic,
  onSendText,
  onListenText,
  onStopVoice,
  schemeResults,
  onExplainScheme,
  t,
  language
}) {
  const [textInput, setTextInput] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => {
    const Recognition = getRecognitionAPI();
    if (!Recognition) {
      return undefined;
    }

    const recognition = new Recognition();
    recognition.lang = language === "hi" ? "hi-IN" : "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      if (isSpeaking || Date.now() < speechCooldownUntil) {
        return;
      }
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        onSendText(transcript);
      }
    };

    recognition.onerror = () => {
      onToggleMic(false);
    };

    recognition.onend = () => {
      onToggleMic(false);
    };

    recognitionRef.current = recognition;
    return () => {
      recognition.stop();
    };
  }, [isSpeaking, language, onSendText, onToggleMic, speechCooldownUntil]);

  useEffect(() => {
    if (!recognitionRef.current) {
      return;
    }

    if (isListening && !isSpeaking) {
      const wait = Math.max(0, speechCooldownUntil - Date.now());
      if (wait > 0) {
        const timer = setTimeout(() => {
          if (!isSpeaking && isListening) {
            try {
              recognitionRef.current?.start();
            } catch {
              onToggleMic(false);
            }
          }
        }, wait);
        return () => clearTimeout(timer);
      }
      try {
        recognitionRef.current.start();
      } catch {
        onToggleMic(false);
      }
    } else {
      recognitionRef.current.stop();
    }
  }, [isListening, isSpeaking, speechCooldownUntil, onToggleMic]);

  const submitText = (event) => {
    event.preventDefault();
    const value = textInput.trim();
    if (!value) {
      return;
    }
    onSendText(value);
    setTextInput("");
  };

  return (
    <section className="mode-wrap">
      <div className="card chat-card">
        <h2>{t.speakMode.chatTitle}</h2>
        <div className="listening-bar">
          <div className="listening-left">
            <Mic size={18} />
            <span>
              {isSpeaking
                ? t.speakMode.speaking
                : isListening
                  ? t.speakMode.autoListeningOn
                  : t.speakMode.autoListeningOff}
            </span>
          </div>
          <div className={`listening-wave ${isListening ? "listening-wave-active" : ""}`}>
            <span />
            <span />
            <span />
          </div>
          {!isListening && !isSpeaking && (
            <button
              type="button"
              className="small-listen-btn"
              onClick={() => onToggleMic(true)}
            >
              {t.speakMode.startListening}
            </button>
          )}
        </div>
        <div className="chat-list">
          {chatMessages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message}
              onListen={onListenText}
              onStopVoice={onStopVoice}
              listenLabel={t.common.listenBtn}
              stopLabel={t.common.stopVoiceBtn}
            />
          ))}
          {isThinking && (
            <div className="chat-row ai-row">
              <div className="chat-bubble ai-bubble thinking-bubble">
                <p>{t.speakMode.thinking}</p>
                <div className="thinking-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}
        </div>
        <form onSubmit={submitText} className="text-form">
          <input
            aria-label={t.speakMode.inputLabel}
            placeholder={t.speakMode.inputPlaceholder}
            value={textInput}
            onChange={(event) => setTextInput(event.target.value)}
            disabled={isThinking}
          />
          <button type="submit" disabled={isThinking}>
            {isThinking ? t.speakMode.sending : t.speakMode.send}
          </button>
        </form>
      </div>

      {schemeResults.length > 0 && (
        <section className="card scheme-wrap">
          <h2>{t.speakMode.schemesTitle}</h2>
          {schemeResults.map((scheme) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              onExplain={onExplainScheme}
              onListen={onListenText}
              t={t}
              language={language}
            />
          ))}
        </section>
      )}
    </section>
  );
}
