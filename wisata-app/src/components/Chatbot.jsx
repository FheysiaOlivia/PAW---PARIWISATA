import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";
import "./Chatbot.css";

export default function Chatbot() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, isOpen]);

  const handleSend = async (event) => {
    event.preventDefault();

    const cleanMessage = message.trim();

    if (!cleanMessage || loading) return;

    const previousMessages = messages;

    setMessages([...previousMessages, { role: "user", content: cleanMessage }]);

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const result = await apiRequest("/chatbot", {
        method: "POST",
        body: {
          message: cleanMessage,
          history: previousMessages.slice(-8),
        },
      });

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: result.answer,
        },
      ]);
    } catch (err) {
      setError(err.message);
      setMessages(previousMessages);
      setMessage(cleanMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend(event);
    }
  };

  const resetChat = () => {
    setMessages([]);
    setError("");
  };

  return (
    <div className="chatbot-widget">
      {isOpen && (
        <section
          className="chatbot-panel"
          aria-label="Asisten ExplorePalembang"
        >
          <header className="chatbot-header">
            <div className="chatbot-header-avatar">EP</div>

            <div className="chatbot-header-copy">
              <strong>Asisten ExplorePalembang</strong>
              <span>
                <i /> Siap membantu perjalananmu
              </span>
            </div>

            <button
              type="button"
              onClick={resetChat}
              className="chatbot-reset"
              title="Mulai percakapan baru"
            >
              ↻
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="chatbot-close"
              aria-label="Tutup chatbot"
            >
              ×
            </button>
          </header>

          <div className="chatbot-messages">
            <div className="chatbot-bubble assistant-bubble">
              Halo! 👋 Aku asisten ExplorePalembang. Mau mencari ide destinasi,
              mengenal budaya, atau merencanakan perjalanan di Palembang?
            </div>

            {!user && (
              <div className="chatbot-login-note">
                Login terlebih dahulu untuk mulai mengirim pesan ke AI.
                <Link to="/login" onClick={() => setIsOpen(false)}>
                  Login
                </Link>
              </div>
            )}

            {messages.map((item, index) => (
              <div
                className={`chatbot-bubble ${
                  item.role === "user" ? "user-bubble" : "assistant-bubble"
                }`}
                key={`${item.role}-${index}`}
              >
                {item.role === "assistant" ? (
                  <ReactMarkdown>{item.content || ""}</ReactMarkdown>
                ) : (
                  item.content
                )}
              </div>
            ))}

            {loading && (
              <div className="chatbot-bubble assistant-bubble chatbot-typing">
                Sedang menyiapkan jawaban...
              </div>
            )}

            {error && <div className="chatbot-error">{error}</div>}

            <div ref={messagesEndRef} />
          </div>

          <form className="chatbot-input-area" onSubmit={handleSend}>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                user ? "Tulis pertanyaanmu..." : "Login untuk mulai chat"
              }
              rows="1"
              maxLength="1000"
              disabled={!user || loading}
            />

            <button
              type="submit"
              disabled={!user || !message.trim() || loading}
              aria-label="Kirim pesan"
            >
              ↑
            </button>
          </form>

          <p className="chatbot-disclaimer">
            Jawaban AI bisa kurang tepat. Periksa kembali informasi penting.
          </p>
        </section>
      )}

      <button
        type="button"
        className={`chatbot-launcher ${isOpen ? "chatbot-launcher-open" : ""}`}
        onClick={() => setIsOpen((current) => !current)}
        aria-label={isOpen ? "Tutup chatbot" : "Buka chatbot"}
      >
        {isOpen ? "×" : "✦"}
      </button>
    </div>
  );
}
