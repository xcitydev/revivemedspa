"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import { site } from "@/lib/site";

type Message = { role: "user" | "assistant"; content: string };

const quickQuestions = [
  "What are your hours?",
  "How much is weight loss?",
  "What specials are running?",
  "How do I book?",
];

const welcome: Message = {
  role: "assistant",
  content:
    "Hi! I'm the Revive virtual concierge. Ask me about our services, specials, hours, or booking — I'm happy to help. ✨",
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || loading) return;

    const history = [...messages, { role: "user" as const, content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The welcome message is UI-only; the API expects user-first history
        body: JSON.stringify({ messages: history.slice(1) }),
      });
      if (!res.ok || !res.body) throw new Error(`Chat request failed: ${res.status}`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: answer }]);
      }
      answer += decoder.decode();
      setMessages([...history, { role: "assistant", content: answer }]);
    } catch {
      setMessages([
        ...history,
        {
          role: "assistant",
          content: `Sorry — I'm having trouble right now. Please call us at ${site.phone} and our team will help!`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Launcher */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Chat with us"}
        aria-expanded={open}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 0.5, bounce: 0, delay: 1 }}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-cream shadow-[0_8px_32px_-8px_rgba(22,24,29,0.5)] transition-colors duration-200 hover:bg-gold active:scale-95"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "chat"}
            initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
            transition={{ type: "spring", duration: 0.3, bounce: 0 }}
          >
            {open ? <X size={22} /> : <MessageCircle size={22} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Revive chat assistant"
            initial={{ opacity: 0, y: 16, scale: 0.97, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 12, scale: 0.98, filter: "blur(4px)" }}
            transition={{ type: "spring", duration: 0.45, bounce: 0 }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-24 right-5 z-40 flex h-[32rem] max-h-[calc(100dvh-8rem)] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl bg-white shadow-[0_0_0_1px_rgba(22,24,29,0.06),0_24px_64px_-16px_rgba(22,24,29,0.3)]"
          >
            {/* Header */}
            <div className="grain relative flex items-center gap-3 bg-ink px-5 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20 text-gold">
                <Sparkles size={17} />
              </span>
              <div>
                <p className="text-sm font-semibold text-cream">Revive Concierge</p>
                <p className="text-xs text-cream/50">Ask about services, specials & booking</p>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-md bg-ink text-cream"
                        : "rounded-bl-md bg-cream-deep/70 text-ink"
                    }`}
                  >
                    {msg.content ? (
                      renderWithLinks(msg.content)
                    ) : (
                      <span className="inline-flex gap-1" aria-label="Assistant is typing">
                        <TypingDot delay={0} />
                        <TypingDot delay={0.15} />
                        <TypingDot delay={0.3} />
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {quickQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => send(q)}
                      className="rounded-full border border-gold/40 px-3.5 py-1.5 text-xs font-medium text-gold transition-colors duration-150 hover:bg-gold hover:text-white"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question…"
                aria-label="Your question"
                className="flex-1 rounded-full bg-cream-deep/60 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-1 focus:ring-gold"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-white transition-all duration-200 hover:bg-[#9a7a49] active:scale-95 disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const linkClass = "font-semibold text-gold underline underline-offset-2 hover:text-ink";

/**
 * Renders the light markdown the concierge uses: [text](url) links and
 * **bold**. Internal links use Next's client-side navigation so the open
 * chat keeps its history.
 */
function renderWithLinks(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*\n]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [full, label, href, bold] = match;
    if (bold !== undefined) {
      parts.push(
        <strong key={match.index} className="font-semibold">
          {bold}
        </strong>,
      );
    } else if (href.startsWith("/")) {
      parts.push(
        <Link key={match.index} href={href} className={linkClass}>
          {label}
        </Link>,
      );
    } else if (/^(https?:|tel:|mailto:)/.test(href)) {
      parts.push(
        <a
          key={match.index}
          href={href}
          className={linkClass}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {label}
        </a>,
      );
    } else {
      parts.push(full);
    }
    last = match.index + full.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function TypingDot({ delay }: { delay: number }) {
  return (
    <motion.span
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 1, repeat: Infinity, delay, ease: "easeInOut" }}
      className="h-1.5 w-1.5 rounded-full bg-gold"
    />
  );
}
