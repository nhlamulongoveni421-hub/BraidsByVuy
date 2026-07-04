import { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Sparkles, MessageCircle, PhoneCall, RefreshCw } from "lucide-react";
import { ChatMessage } from "../types";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize with a warm welcoming message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content: "Hello! Warm welcome to BraidsByVuyo. I'm your virtual studio assistant. How can I help you care for your crown today?",
          timestamp: new Date()
        }
      ]);
    }
  }, []);

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Create user message
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      // Build history payload for server
      const chatHistory = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory
        }),
      });

      const data = await res.json();
      
      const botMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: data.text,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error("Chatbot query failed:", err);
      // Friendly local fallback if connection fails
      const fallbackMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: "I'm having a slight connection issue, but our team in Wendywood is ready to help! Feel free to email info@braidsbyvuyo.com or WhatsApp us at +27 64 553 6739.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const suggestionChips = [
    "Do braids come with a wash?",
    "Are you open on Sunday?",
    "Difference between faux and distressed locs?",
    "What is the starting price?",
  ];

  return (
    <>
      {/* FLOATING WHATSAPP BUTTON - Positioned on the BOTTOM-LEFT for balanced layouts */}
      <a
        href="https://wa.me/27645536739"
        target="_blank"
        rel="noopener noreferrer"
        referrerPolicy="no-referrer"
        className="fixed left-4 bottom-4 md:left-6 md:bottom-6 z-40 bg-green-500 hover:bg-green-600 text-white p-3 md:p-3.5 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center border border-green-400/30"
        title="WhatsApp Vuyo"
        aria-label="WhatsApp Vuyo"
      >
        <PhoneCall className="w-5 h-5 fill-white/10" />
        {/* Compact label on desktop only */}
        <span className="hidden md:inline-block ml-2 text-xs font-sans uppercase tracking-widest font-bold">WhatsApp</span>
      </a>

      {/* FLOATING CHAT TRIGGER BUTTON - Bottom-right, slightly lower/smaller for clean mobile layout */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-3 bottom-3 md:right-6 md:bottom-6 z-40 bg-charcoal-900 hover:bg-gold-500 text-white p-3 md:p-4 rounded-full shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center border border-gold-400/20"
        title="Chat with Vuyo's Studio"
        aria-label="Toggle Chatbot"
      >
        {isOpen ? (
          <X className="w-5 h-5 md:w-6 h-6 text-gold-400" />
        ) : (
          <div className="flex items-center space-x-1.5">
            <MessageSquare className="w-5 h-5 md:w-6 h-6 text-gold-400" />
            <span className="hidden md:inline-block text-xs uppercase tracking-widest font-sans font-bold pr-1">Ask Us Anything</span>
          </div>
        )}
      </button>

      {/* CHAT WINDOW OVERLAY */}
      {isOpen && (
        <div className="fixed right-3 bottom-16 md:right-6 md:bottom-24 w-[92vw] sm:w-[380px] h-[500px] bg-linen-50 border border-linen-200 shadow-2xl z-50 flex flex-col overflow-hidden animate-fade-in font-sans">
          {/* Chat Header */}
          <div className="bg-charcoal-900 text-white p-4 flex items-center justify-between border-b border-charcoal-800 shrink-0">
            <div className="flex items-center space-x-2.5">
              <div className="bg-gold-500 p-2 rounded-full border border-gold-400/30">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold tracking-wide text-white">Vuyo's Assistant</h4>
                <p className="text-[9px] text-gold-400 uppercase tracking-widest font-sans">Online • Sandton, SA</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-charcoal-400 hover:text-white"
              aria-label="Close Chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4 no-scrollbar bg-linen-50/50">
            {messages.map(m => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-sm p-3 shadow-sm border text-xs leading-relaxed ${
                    m.role === "user"
                      ? "bg-charcoal-900 text-white border-charcoal-950"
                      : "bg-white text-charcoal-800 border-linen-200"
                  }`}
                >
                  <p className="font-sans font-light whitespace-pre-wrap">{m.content}</p>
                  <span className="block text-[8px] text-right mt-1.5 opacity-50 font-sans">
                    {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {/* Simulated typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-linen-200 p-3 shadow-sm text-xs text-charcoal-500 rounded-sm flex items-center space-x-1 font-sans">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-gold-500" />
                  <span className="font-light italic">Assistant is typing...</span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Suggestion Chips Box */}
          {messages.length < 4 && (
            <div className="px-4 py-2 bg-linen-100 border-t border-linen-200 shrink-0">
              <p className="text-[9px] uppercase tracking-wider text-charcoal-400 font-bold mb-1.5">FAQ Suggestion Chips</p>
              <div className="flex flex-wrap gap-1.5">
                {suggestionChips.map(chip => (
                  <button
                    key={chip}
                    onClick={() => handleSuggestClick(chip)}
                    className="text-[10px] bg-white border border-linen-200 hover:border-gold-400 px-2 py-1 transition-colors text-charcoal-600 font-sans text-left"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Chat form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(input);
            }}
            className="p-3 bg-white border-t border-linen-200 flex items-center space-x-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask us anything about our braids..."
              className="flex-grow bg-linen-50 border border-linen-200 px-3 py-2.5 text-xs focus:outline-none focus:border-gold-400 focus:bg-white text-charcoal-800"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="bg-charcoal-900 hover:bg-gold-500 disabled:opacity-40 disabled:hover:bg-charcoal-900 text-white p-2.5 rounded-sm transition-colors flex items-center justify-center shrink-0"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4 text-gold-400" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
