import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SAMPLE_HELPERS } from "@/data/sample";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, createRoute } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle,
  MapPin,
  Send,
  Shield,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Route as rootRoute } from "./__root";

// ─── Types ────────────────────────────────────────────────────────────────────

type LocalChatMessage = {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: string;
};

// ─── Quick Prompts ────────────────────────────────────────────────────────────

const QUICK_PROMPTS = [
  { text: "How crowded is it now?", emoji: "🔴" },
  { text: "Can I walk from here?", emoji: "🚶" },
  { text: "Best time to visit?", emoji: "⏰" },
  { text: "Safe for family?", emoji: "👨‍👩‍👧" },
];

// ─── Sample thread messages per helper ───────────────────────────────────────

function buildInitialMessages(helperName: string): LocalChatMessage[] {
  return [
    {
      id: 1,
      text: `Namaste! 🙏 Main ${helperName} hoon, Vrindavan ka local guide. I've been here 15+ years — temples, routes, food, or any local advice, just ask!`,
      isUser: false,
      timestamp: "10:02 AM",
    },
    {
      id: 2,
      text: "Hi! We're planning to visit Banke Bihari Temple tomorrow morning. Any tips on how to avoid the crowds?",
      isUser: true,
      timestamp: "10:04 AM",
    },
    {
      id: 3,
      text: "Great choice! 🛕 Arrive by 7:30 AM sharp — that's opening time. Use the side gate on Rangji Road (less known to tourists). Queue there is usually 3x faster. Avoid weekends if you can, weekday mornings are best.",
      isUser: false,
      timestamp: "10:05 AM",
    },
    {
      id: 4,
      text: "We have two elderly parents with us. Is there any VIP/senior queue?",
      isUser: true,
      timestamp: "10:07 AM",
    },
    {
      id: 5,
      text: "Yes! There's a separate senior/disabled darshan line at the right side of the main gate. Show any senior ID or just explain to the seva sevak — they're very helpful. I can also accompany your family as a Darshan Saathi if you book the companion service 🙏",
      isUser: false,
      timestamp: "10:08 AM",
    },
  ];
}

// ─── Login Wall ───────────────────────────────────────────────────────────────

function LoginWall({ inline = false }: { inline?: boolean }) {
  const { login, loginStatus } = useInternetIdentity();

  if (inline) {
    return (
      <div
        className="flex items-center gap-3"
        data-ocid="login-to-reply-inline"
      >
        <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
          <Shield className="h-4 w-4 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-foreground">
            Login to reply / जवाब दें
          </p>
          <p className="text-[11px] text-muted-foreground truncate">
            Login to send messages to this helper
          </p>
        </div>
        <Button
          size="sm"
          onClick={() => login()}
          disabled={loginStatus === "logging-in"}
          className="rounded-xl shrink-0"
          data-ocid="login-to-chat"
        >
          {loginStatus === "logging-in" ? "..." : "Login"}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-4">
      <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
        <Shield className="h-8 w-8 text-primary" />
      </div>
      <div>
        <h2 className="font-display font-bold text-xl text-foreground mb-1">
          Login to Chat / चैट करें
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Connect securely with verified local helpers. Login with Internet
          Identity to start chatting.
        </p>
      </div>
      <Button
        onClick={() => login()}
        disabled={loginStatus === "logging-in"}
        className="rounded-xl px-6"
        data-ocid="login-to-chat"
      >
        {loginStatus === "logging-in" ? "Logging in..." : "Login to Continue"}
      </Button>
    </div>
  );
}

// ─── Chat Page ────────────────────────────────────────────────────────────────

function ChatPage() {
  const { threadId } = Route.useParams();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  // Resolve helper from threadId — threadId can be "helper-1", "1", "thread-1", etc.
  const helperId = Number(threadId.replace(/\D+/g, "")) || 1;
  const helper =
    SAMPLE_HELPERS.find((h) => Number(h.id) === helperId) ?? SAMPLE_HELPERS[0];

  const [messages, setMessages] = useState<LocalChatMessage[]>(
    buildInitialMessages(helper.name),
  );
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Scroll on new messages via layout effect
  useEffect(scrollToBottom);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: LocalChatMessage = {
      id: Date.now(),
      text,
      isUser: true,
      timestamp: new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulate helper reply after short delay
    setTimeout(() => {
      const reply: LocalChatMessage = {
        id: Date.now() + 1,
        text: "Dhanyawad for your question! 🙏 I'll share the best local advice for you. For the quickest help, you can also book me as your Darshan Saathi — tap 'Book Companion' below.",
        isUser: false,
        timestamp: new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, reply]);
    }, 900);
  };

  const appendChip = (text: string) => {
    setInput((prev) => (prev ? `${prev} ${text}` : text));
  };

  const initials = helper.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="flex flex-col h-dvh bg-background">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="bg-card border-b border-border shrink-0">
        <div className="px-3 py-3 flex items-center gap-3">
          <Link
            to="/assist"
            className="p-1.5 rounded-full hover:bg-muted transition-smooth"
            aria-label="Go back to Assist"
            data-ocid="chat-back"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </Link>

          {/* Avatar */}
          <div className="h-10 w-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm shrink-0 ring-2 ring-primary/20">
            {initials}
          </div>

          {/* Name + status */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-body font-semibold text-sm text-foreground truncate">
                {helper.name}
              </p>
              {helper.isVerified && (
                <CheckCircle className="h-3.5 w-3.5 text-primary shrink-0" />
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block shrink-0" />
              <span className="text-xs text-muted-foreground truncate">
                {helper.area} · {helper.languages.slice(0, 2).join(", ")}
              </span>
            </div>
          </div>

          {/* Badges + share */}
          <div className="flex items-center gap-2 shrink-0">
            {helper.isVerified && (
              <Badge
                variant="secondary"
                className="text-[10px] px-1.5 py-0 hidden sm:flex"
              >
                Verified
              </Badge>
            )}
            <button
              type="button"
              className="p-1.5 rounded-full hover:bg-muted transition-smooth"
              aria-label="Share place link"
              data-ocid="share-place-link"
              onClick={() => {
                if (navigator.share) {
                  void navigator.share({
                    title: `Chat with ${helper.name} on YatraGuide`,
                    url: window.location.href,
                  });
                } else {
                  void navigator.clipboard.writeText(window.location.href);
                }
              }}
            >
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Safety Notice ───────────────────────────────────────────────── */}
      <div className="mx-3 mt-3 mb-1 shrink-0">
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 flex items-start gap-2">
          <AlertCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-xs text-emerald-800 leading-relaxed">
            <span className="font-semibold">
              ✓ This helper is verified by YatraGuide.
            </span>{" "}
            Never share personal financial info or UPI credentials. Keep all
            payments through the app.
          </p>
        </div>
      </div>

      {/* ── Messages ────────────────────────────────────────────────────── */}
      <div
        className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-3"
        data-ocid="messages-thread"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex ${msg.isUser ? "justify-end" : "justify-start"} items-end gap-2`}
            >
              {/* Helper avatar for helper messages */}
              {!msg.isUser && (
                <div className="h-7 w-7 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-[10px] shrink-0 mb-0.5">
                  {initials}
                </div>
              )}

              <div
                className={`max-w-[78%] rounded-2xl px-4 py-2.5 ${
                  msg.isUser
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-card border border-border text-foreground rounded-bl-sm shadow-sm"
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p
                  className={`text-[10px] mt-1 ${
                    msg.isUser
                      ? "text-primary-foreground/60 text-right"
                      : "text-muted-foreground"
                  }`}
                >
                  {msg.timestamp}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* ── Escalate CTA ────────────────────────────────────────────────── */}
      <div className="px-3 pt-2 pb-1 shrink-0 border-t border-border/50">
        <Link to="/book/$helperId" params={{ helperId: String(helper.id) }}>
          <Button
            variant="default"
            className="w-full rounded-xl font-semibold text-sm gap-2"
            data-ocid="escalate-booking-cta"
          >
            <BookOpen className="h-4 w-4" />
            Escalate to Booking / बुकिंग करें
          </Button>
        </Link>
      </div>

      {/* ── Quick Prompts ───────────────────────────────────────────────── */}
      <div
        className="flex gap-2 overflow-x-auto px-3 py-2 shrink-0 scrollbar-hide"
        data-ocid="quick-prompts"
      >
        {QUICK_PROMPTS.map((chip) => (
          <button
            key={chip.text}
            type="button"
            onClick={() => isAuthenticated && appendChip(chip.text)}
            className={`shrink-0 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium whitespace-nowrap transition-smooth ${
              isAuthenticated
                ? "hover:bg-primary/10 active:scale-95 cursor-pointer"
                : "opacity-60 cursor-not-allowed"
            }`}
            data-ocid="quick-prompt-chip"
          >
            {chip.text} {chip.emoji}
          </button>
        ))}
      </div>

      {/* ── Input bar (gated) ───────────────────────────────────────────── */}
      {isAuthenticated ? (
        <div
          className="px-3 pb-5 pt-1 border-t border-border flex gap-2 items-center shrink-0 bg-card"
          data-ocid="chat-input-bar"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Type a message... / संदेश लिखें"
            className="flex-1 rounded-xl bg-background"
            data-ocid="chat-input"
            autoComplete="off"
          />
          <Button
            variant="default"
            size="icon"
            className="rounded-xl shrink-0 h-10 w-10"
            onClick={sendMessage}
            disabled={!input.trim()}
            aria-label="Send message / भेजें"
            data-ocid="send-message-btn"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div
          className="px-3 pb-5 pt-2 border-t border-border shrink-0 bg-card"
          data-ocid="login-to-reply-bar"
        >
          <LoginWall inline />
        </div>
      )}
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chat/$threadId",
  component: ChatPage,
});
