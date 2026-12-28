"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const WELCOME_MESSAGE =
  "Hey! I'm the FTY LAB assistant. Ask me anything about our programs, pricing, coaches, or booking.";
const MAX_MESSAGES = 20;
const MAX_INPUT_LENGTH = 500;

// The assistant writes **bold**, [links](https://...) and plain web addresses.
// Show those three properly. Everything else stays plain text.
const REPLY_PATTERN =
  /\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s)<>]*[^\s)<>.,;:!?'"*])/g;

function formatReply(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let end = 0;

  for (const match of text.matchAll(REPLY_PATTERN)) {
    const [whole, bold, label, labelUrl, bareUrl] = match;
    const start = match.index ?? 0;
    if (start > end) parts.push(text.slice(end, start));

    if (bold) {
      parts.push(<strong key={start}>{formatReply(bold)}</strong>);
    } else {
      const url = labelUrl ?? bareUrl;
      parts.push(
        <a
          key={start}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-gold underline underline-offset-2"
        >
          {label ? label.replaceAll("**", "") : url}
        </a>,
      );
    }
    end = start + whole.length;
  }

  if (end < text.length) parts.push(text.slice(end));
  return parts;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Focus input when panel opens + lock body scroll on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 150);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Fix iOS Safari keyboard: position panel relative to visual viewport
  useEffect(() => {
    if (!isOpen) return;
    const vv = window.visualViewport;
    if (!vv) return;

    const onViewportChange = () => {
      const panel = panelRef.current;
      if (!panel) return;

      // On iOS Safari, window.innerHeight stays constant while vv.height
      // shrinks when the keyboard opens. On Android/desktop, both change
      // together so this logic won't activate.
      const heightDiff = window.innerHeight - vv.height;
      const isKeyboardOpen = heightDiff > 150;

      if (isKeyboardOpen) {
        // Fill the visible area above the keyboard
        panel.style.top = `${vv.offsetTop}px`;
        panel.style.bottom = "auto";
        panel.style.height = `${vv.height}px`;
        panel.style.borderTopLeftRadius = "0";
        panel.style.borderTopRightRadius = "0";
      } else {
        // Reset — let CSS bottom-sheet styles take over
        panel.style.top = "";
        panel.style.bottom = "";
        panel.style.height = "";
        panel.style.borderTopLeftRadius = "";
        panel.style.borderTopRightRadius = "";
      }

      requestAnimationFrame(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "instant" });
      });
    };

    vv.addEventListener("resize", onViewportChange);
    vv.addEventListener("scroll", onViewportChange);

    const panelEl = panelRef.current;
    return () => {
      vv.removeEventListener("resize", onViewportChange);
      vv.removeEventListener("scroll", onViewportChange);
      if (panelEl) {
        panelEl.style.top = "";
        panelEl.style.bottom = "";
        panelEl.style.height = "";
        panelEl.style.borderTopLeftRadius = "";
        panelEl.style.borderTopRightRadius = "";
      }
    };
  }, [isOpen]);

  const sendMessage = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;

    if (messages.length >= MAX_MESSAGES * 2) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "We've reached the conversation limit. Please refresh the page to start a new chat, or contact us at ftylab831@gmail.com.",
        },
      ]);
      return;
    }

    const userMessage: Message = { role: "user", content: trimmed.slice(0, MAX_INPUT_LENGTH) };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        const errorText =
          errorData?.error ?? "Something went wrong. Please try again.";
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: errorText },
        ]);
        setIsStreaming(false);
        return;
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("No reader");

      const decoder = new TextDecoder();
      let assistantContent = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistantContent += decoder.decode(value, { stream: true });
        const snapshot = assistantContent;
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: snapshot,
          };
          return updated;
        });
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't connect. Please try again or contact us at ftylab831@gmail.com.",
        },
      ]);
    } finally {
      setIsStreaming(false);
    }
  }, [input, isStreaming, messages]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-black shadow-lg transition-transform hover:scale-105 active:scale-95"
        aria-label="Open chat"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    );
  }

  return (
    <>
      {/* Backdrop — semi-transparent so website stays visible */}
      <div
        className="fixed inset-0 z-[99] bg-black/60 backdrop-blur-sm sm:hidden touch-none"
        onClick={() => setIsOpen(false)}
      />

      {/* Chat panel */}
      <div ref={panelRef} className="fixed bottom-0 left-0 right-0 z-[100] flex flex-col h-[80dvh] rounded-t-2xl border-t border-neutral-800 bg-neutral-950/95 backdrop-blur-xl overscroll-none sm:bottom-6 sm:right-6 sm:left-auto sm:h-[520px] sm:max-h-[80vh] sm:w-[380px] sm:rounded-2xl sm:border sm:border-neutral-800 sm:shadow-2xl sm:bg-neutral-950 sm:backdrop-blur-none">
        {/* Mobile drag handle */}
        <div className="flex justify-center pt-2 pb-0 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-neutral-700" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-3 shrink-0">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-sm font-semibold text-white">
              FTY LAB Assistant
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            aria-label="Close chat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-none px-4 py-4 space-y-3">
          {/* Welcome message */}
          <div className="flex justify-start">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-neutral-800 px-4 py-2.5 text-sm text-neutral-100">
              {WELCOME_MESSAGE}
            </div>
          </div>

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap break-words ${
                  msg.role === "user"
                    ? "rounded-tr-sm bg-brand-gold/20 text-brand-gold"
                    : "rounded-tl-sm bg-neutral-800 text-neutral-100"
                }`}
              >
                {msg.role === "assistant" ? formatReply(msg.content) : msg.content}
              </div>
            </div>
          ))}

          {/* Streaming indicator */}
          {isStreaming &&
            messages.length > 0 &&
            messages[messages.length - 1]?.role !== "assistant" && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-neutral-800 px-4 py-2.5 text-sm text-neutral-400">
                  <Loader2 className="h-4 w-4 animate-spin" aria-label="Loading response" />
                </div>
              </div>
            )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-neutral-800 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shrink-0">
          <div className="flex items-end gap-2 max-w-full">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) =>
                setInput(e.target.value.slice(0, MAX_INPUT_LENGTH))
              }
              onKeyDown={handleKeyDown}
              aria-label="Type your message"
              placeholder="Ask about programs, pricing, coaches..."
              rows={1}
              className="min-w-0 flex-1 resize-none rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2.5 text-base text-white placeholder-neutral-500 outline-none focus:border-brand-gold/50 transition-colors"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isStreaming}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gold text-black transition-opacity disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
