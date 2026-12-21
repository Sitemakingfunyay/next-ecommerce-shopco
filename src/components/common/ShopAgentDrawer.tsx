"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, X, CornerDownLeft, Sparkles } from "lucide-react";
import {
  newArrivalsData,
  topSellingData,
  relatedProductData,
} from "@/app/page";

type ProductItem = {
  id: number;
  title: string;
  srcUrl: string;
  price?: number;
  rating?: number;
};

type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
  products?: ProductItem[];
};

export default function ShopAgentDrawer() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Combine and deduplicate all catalog items from your site
  const catalog: ProductItem[] = Array.from(
    new Map(
      [...newArrivalsData, ...topSellingData, ...relatedProductData].map(
        (item) => [item.id, item]
      )
    ).values()
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  // Local smart matcher (zero API keys needed)
  const getAgentReply = (query: string): { text: string; products?: ProductItem[] } => {
    const q = query.toLowerCase().trim();

    if (/^(hi|hello|hey|yo|sup)\b/.test(q)) {
      return {
        text: "Hi! What are you looking for today? Ask me about graphic tees, jeans, shirts, new arrivals, or our top-rated pieces.",
      };
    }

    if (q.includes("new") || q.includes("latest") || q.includes("drop")) {
      return {
        text: "Here are our latest new arrivals:",
        products: newArrivalsData.slice(0, 3),
      };
    }

    if (q.includes("top") || q.includes("best") || q.includes("popular")) {
      return {
        text: "Here are our most popular pieces right now:",
        products: topSellingData.slice(0, 3),
      };
    }

    if (q.includes("all") || q.includes("catalog") || q.includes("everything")) {
      return {
        text: "Here is a look at our current collection:",
        products: catalog.slice(0, 4),
      };
    }

    // Match keywords against product titles
    const keywords = q
      .replace(/[^a-z0-9\s]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !["the", "for", "and", "with", "show", "find", "looking"].includes(w));

    const matches = catalog.filter((item) => {
      const title = item.title.toLowerCase();
      return keywords.some((kw) => title.includes(kw) || title.includes(kw.replace(/s$/, "")));
    });

    if (matches.length > 0) {
      return {
        text: `Here ${matches.length === 1 ? "is a piece" : "are some pieces"} matching "${query}":`,
        products: matches.slice(0, 4),
      };
    }

    return {
      text: "I couldn't find an exact match for that, but check out these featured pieces from our lookbook:",
      products: catalog.slice(0, 3),
    };
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: input.trim(),
    };

    const reply = getAgentReply(input);
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      text: reply.text,
      products: reply.products,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {/* Floating Button to Open Shop Agent */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open Shop Agent"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-black px-5 py-3.5 text-sm font-medium text-white shadow-lg transition hover:bg-black/85"
      >
        <Sparkles className="h-4 w-4" />
        <span>Shop Agent</span>
      </button>

      {/* Slide-Over Drawer Matching Your Screenshot */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30">
          <div className="flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl">
            {/* Top Bar: Title + Trash + Close */}
            <div className="flex items-center justify-between px-6 py-5">
              <h2 className="text-lg font-medium text-black">Shop Agent</h2>
              <div className="flex items-center gap-3 text-black/70">
                <button
                  onClick={() => setMessages([])}
                  title="Clear chat"
                  aria-label="Clear chat"
                  className="rounded-lg p-1.5 hover:bg-black/5 hover:text-black transition"
                >
                  <Trash2 className="h-5 w-5 stroke-[1.75]" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  title="Close"
                  aria-label="Close"
                  className="rounded-lg p-1.5 hover:bg-black/5 hover:text-black transition"
                >
                  <X className="h-5 w-5 stroke-[1.75]" />
                </button>
              </div>
            </div>

            {/* Chat Messages Area */}
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col justify-end">
              <div className="space-y-4">
                {messages.length === 0 && (
                  <p className="text-[15px] text-black/80">
                    Hi! What are you looking for today?
                  </p>
                )}

                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${
                      m.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    {m.role === "user" ? (
                      <div className="rounded-2xl bg-black px-4 py-2.5 text-[15px] text-white max-w-[80%]">
                        {m.text}
                      </div>
                    ) : (
                      <div className="w-full space-y-3">
                        <p className="text-[15px] text-black leading-relaxed">
                          {m.text}
                        </p>

                        {/* Clickable Linked Product Cards */}
                        {m.products && m.products.length > 0 && (
                          <div className="grid grid-cols-1 gap-2.5 pt-1">
                            {m.products.map((item) => {
                              const href = `/shop/product/${item.id}/${item.title
                                .split(" ")
                                .join("-")}`;
                              return (
                                <Link
                                  key={item.id}
                                  href={href}
                                  onClick={() => setOpen(false)}
                                  className="flex items-center gap-3 rounded-xl border border-black/10 p-2.5 hover:border-black/30 hover:bg-black/[0.02] transition"
                                >
                                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#F0EEED]">
                                    <Image
                                      src={item.srcUrl}
                                      alt={item.title}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-black">
                                      {item.title}
                                    </p>
                                    <p className="text-xs text-black/60 mt-0.5">
                                      View piece →
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>
            </div>

            {/* Bottom Input Box Matching Screenshot */}
            <div className="p-5 pt-2">
              <form
                onSubmit={handleSend}
                className="flex items-center rounded-2xl border border-black/20 bg-white px-4 py-2.5 focus-within:border-black transition"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything..."
                  className="flex-1 bg-transparent text-[15px] text-black placeholder:text-black/45 outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/45 text-white transition hover:bg-black disabled:opacity-40"
                >
                  <CornerDownLeft className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
