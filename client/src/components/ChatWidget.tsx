/* SiriusFlow ChatWidget
   Design: Minimalist floating chat widget, neon glow
   Theme: Dark, electric blue accents */

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Minimize2 } from "lucide-react";

interface Message {
  id: string;
  type: "user" | "bot";
  text: string;
  timestamp: Date;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      text: "Merhaba! 👋 SiriusFlow hakkında sorularınız var mı?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      text: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        text: "Teşekkür ederim! Sorunuz hakkında daha fazla bilgi için lütfen info@siriusflow.ai adresine yazın veya +90 (212) 000 00 00 numarasını arayın.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
        style={{
          background: "linear-gradient(135deg, #00d4ff, #8b5cf6)",
          boxShadow: "0 0 30px rgba(0,212,255,0.5), 0 0 60px rgba(139,92,246,0.3)",
          border: "1px solid rgba(0,212,255,0.3)",
        }}
      >
        <MessageCircle className="w-6 h-6" style={{ color: "#030712" }} />
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-6 right-6 z-40 w-96 rounded-2xl overflow-hidden shadow-2xl"
      style={{
        background: "linear-gradient(135deg, rgba(13,27,62,0.95) 0%, rgba(10,15,30,0.95) 100%)",
        border: "1px solid rgba(0,212,255,0.2)",
        boxShadow: "0 0 40px rgba(0,212,255,0.15), 0 0 80px rgba(0,212,255,0.08)",
        maxHeight: isMinimized ? "auto" : "600px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        className="p-4 flex items-center justify-between"
        style={{
          background: "linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(139,92,246,0.1) 100%)",
          borderBottom: "1px solid rgba(0,212,255,0.1)",
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: "#06ffa5" }}
          />
          <h3
            className="font-bold text-sm"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              color: "#e2e8f0",
            }}
          >
            SiriusFlow Destek
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 rounded-lg transition-all duration-200"
            style={{
              background: "rgba(255,255,255,0.05)",
              color: "rgba(226,232,240,0.6)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg transition-all duration-200"
            style={{
              background: "rgba(255,255,255,0.05)",
              color: "rgba(226,232,240,0.6)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>\n          {/* Messages */}\n          <div
            className="flex-1 overflow-y-auto p-4 space-y-4"
            style={{ maxHeight: "400px" }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className="max-w-xs px-4 py-2.5 rounded-lg text-sm"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    background:
                      msg.type === "user"
                        ? "rgba(0,212,255,0.15)"
                        : "rgba(255,255,255,0.05)",
                    color:
                      msg.type === "user"
                        ? "#00d4ff"
                        : "rgba(226,232,240,0.7)",
                    border:
                      msg.type === "user"
                        ? "1px solid rgba(0,212,255,0.3)"
                        : "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            className="p-4 border-t"
            style={{ borderColor: "rgba(0,212,255,0.1)" }}
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Mesaj yazın..."
                className="flex-1 px-3 py-2 rounded-lg text-sm outline-none transition-all duration-200"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(0,212,255,0.15)",
                  color: "#e2e8f0",
                }}
                onFocus={(e) => {
                  (e.target as HTMLInputElement).style.borderColor =
                    "rgba(0,212,255,0.4)";
                  (e.target as HTMLInputElement).style.boxShadow =
                    "0 0 0 3px rgba(0,212,255,0.08)";
                }}
                onBlur={(e) => {
                  (e.target as HTMLInputElement).style.borderColor =
                    "rgba(0,212,255,0.15)";
                  (e.target as HTMLInputElement).style.boxShadow = "none";
                }}
              />
              <button
                onClick={handleSend}
                className="p-2 rounded-lg transition-all duration-200"
                style={{
                  background: "rgba(0,212,255,0.15)",
                  color: "#00d4ff",
                  border: "1px solid rgba(0,212,255,0.3)",
                }}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
