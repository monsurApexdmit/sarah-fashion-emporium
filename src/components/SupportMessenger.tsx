import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ChatMessage {
  id: number;
  text: string;
  sender: "user" | "support";
  time: string;
}

const quickReplies = [
  "Track my order",
  "Return & refund",
  "Size guide",
  "Shipping info",
];

const autoReply = (text: string): string => {
  const t = text.toLowerCase();
  if (t.includes("track") || t.includes("order")) {
    return "You can track your order from the 'My Orders' section. Could you share your order ID?";
  }
  if (t.includes("return") || t.includes("refund")) {
    return "We offer easy 7-day returns. Visit our Return Policy page for full details.";
  }
  if (t.includes("size")) {
    return "Each product page has a detailed size guide. Need help with a specific item?";
  }
  if (t.includes("ship") || t.includes("delivery")) {
    return "Free shipping on orders over $100. Standard delivery takes 3–5 business days.";
  }
  if (t.includes("hi") || t.includes("hello") || t.includes("hey")) {
    return "Hi there! 👋 Welcome to Sarah Fashion. How can I help you today?";
  }
  return "Thanks for your message! Our team will get back to you shortly. Meanwhile, feel free to browse our latest collection.";
};

const formatTime = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const SupportMessenger = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "Hi! 👋 Welcome to Sarah Fashion. How can we help you today?",
      sender: "support",
      time: formatTime(),
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: Date.now(),
      text: trimmed,
      sender: "user",
      time: formatTime(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: Date.now() + 1, text: autoReply(trimmed), sender: "support", time: formatTime() },
      ]);
    }, 700);
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close support chat" : "Open support chat"}
        className="fixed bottom-20 lg:bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gold text-primary-foreground shadow-lg hover:scale-105 active:scale-95 transition-transform flex items-center justify-center"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-36 lg:bottom-24 right-3 sm:right-6 z-40 w-[calc(100vw-1.5rem)] sm:w-96 h-[28rem] max-h-[calc(100vh-12rem)] bg-background border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-primary text-primary-foreground px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gold flex items-center justify-center font-heading font-semibold">
                SF
              </div>
              <div>
                <p className="font-heading text-base font-semibold leading-tight">Sarah Fashion Support</p>
                <p className="text-xs opacity-80 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-green-400 inline-block" />
                  Online — typically replies in minutes
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-secondary/30">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm font-body leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-gold text-primary-foreground rounded-br-sm"
                      : "bg-background border border-border text-foreground rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-muted-foreground mt-1 px-1">{msg.time}</span>
              </div>
            ))}
          </div>

          {/* Quick replies */}
          {messages.length <= 1 && (
            <div className="px-4 py-2 flex flex-wrap gap-2 border-t border-border bg-background">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-xs px-3 py-1.5 rounded-full border border-border text-foreground hover:bg-gold hover:text-primary-foreground hover:border-gold transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 p-3 border-t border-border bg-background"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1"
            />
            <Button type="submit" size="icon" className="bg-gold hover:bg-gold/90 text-primary-foreground shrink-0">
              <Send size={16} />
            </Button>
          </form>
        </div>
      )}
    </>
  );
};

export default SupportMessenger;
