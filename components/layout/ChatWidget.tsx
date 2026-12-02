"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { answer, greeting, whatsappLink, type BotReply } from "@/lib/chatbot";

type NewMessage = { role: "bot"; reply: BotReply } | { role: "user"; text: string };
type Message = NewMessage & { id: number };

const WA_DEFAULT = "Hello Pearl Insurance Broker, I have a question.";

/**
 * Floating help chat. Rule-based (see lib/chatbot.ts): answers general questions
 * from the site's own content and hands detailed questions to WhatsApp.
 * Lives in the root layout, so the conversation survives page navigation.
 */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const nextId = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const push = useCallback((m: NewMessage) => {
    setMessages((prev) => [...prev, { ...m, id: nextId.current++ }]);
  }, []);

  const openChat = () => {
    setOpen(true);
    if (messages.length === 0) push({ role: "bot", reply: greeting });
  };
  const closeChat = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) launcherRef.current?.focus();
  }, []);

  const ask = (q: string) => {
    const question = q.trim();
    if (!question || typing) return;
    push({ role: "user", text: question });
    setInput("");
    setTyping(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(() => {
      push({ role: "bot", reply: answer(question) });
      setTyping(false);
    }, reduce ? 150 : 550 + Math.min(question.length * 6, 400));
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  // Focus the input on open (desktop only — avoids popping the keyboard over the answer on phones)
  useEffect(() => {
    if (open && window.matchMedia("(min-width: 701px)").matches) inputRef.current?.focus();
  }, [open]);

  // Keep the newest message in view
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeChat();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeChat]);

  // On phones the panel covers the page, so close it when a link takes the visitor elsewhere
  const onLink = () => {
    if (window.matchMedia("(max-width: 700px)").matches) closeChat(false);
  };

  const last = messages[messages.length - 1];

  return (
    <div className={`chatbot${open ? " is-open" : ""}`}>
      <section
        id="chatbot-panel"
        className="chatbot__panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="chatbot-title"
        aria-hidden={!open}
        inert={!open}
      >
        <header className="chatbot__head">
          <span className="chatbot__avatar" aria-hidden="true">
            <Image src="/images/brand/pearl-mark.png" alt="" width={22} height={22} />
          </span>
          <div className="chatbot__heading">
            <h2 id="chatbot-title">Pearl Assistant</h2>
            <p>Questions about our insurance services</p>
          </div>
          <button type="button" className="chatbot__icon-btn" onClick={() => closeChat()} aria-label="Close chat">
            <Icon name="close" />
          </button>
        </header>

        <div className="chatbot__log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions">
          {messages.map((m) =>
            m.role === "user" ? (
              <div key={m.id} className="chatbot__msg chatbot__msg--user">
                <p>{m.text}</p>
              </div>
            ) : (
              <div key={m.id} className="chatbot__msg chatbot__msg--bot">
                {m.reply.text.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
                {m.reply.bullets ? (
                  <ul>
                    {m.reply.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : null}
                {m.reply.links?.length ? (
                  <div className="chatbot__links">
                    {m.reply.links.map((l) => (
                      <Link key={l.href} href={l.href} onClick={onLink}>
                        {l.label}
                        <Icon name="arrow-right" />
                      </Link>
                    ))}
                  </div>
                ) : null}
                {m.reply.whatsapp ? (
                  <a className="chatbot__wa" href={whatsappLink(m.reply.whatsapp)} target="_blank" rel="noopener noreferrer">
                    <Icon name="whatsapp" />
                    Continue on WhatsApp
                  </a>
                ) : null}
              </div>
            )
          )}

          {typing ? (
            <div className="chatbot__msg chatbot__msg--bot chatbot__typing" aria-label="Assistant is typing">
              <span />
              <span />
              <span />
            </div>
          ) : null}

          {!typing && last?.role === "bot" && last.reply.chips?.length ? (
            <div className="chatbot__chips" aria-label="Suggested questions">
              {last.reply.chips.map((c) => (
                <button key={c} type="button" onClick={() => ask(c)}>
                  {c}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <form
          className="chatbot__form"
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <label htmlFor="chatbot-input" className="sr-only">
            Type your question
          </label>
          <input
            id="chatbot-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question…"
            autoComplete="off"
            maxLength={300}
            enterKeyHint="send"
          />
          <button type="submit" className="chatbot__send" aria-label="Send" disabled={!input.trim() || typing}>
            <Icon name="send" />
          </button>
        </form>

        <p className="chatbot__foot">
          General information only, not policy advice.{" "}
          <a href={whatsappLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer">
            Chat with our team
          </a>
        </p>
      </section>

      <button
        ref={launcherRef}
        type="button"
        className="chatbot__launcher"
        aria-expanded={open}
        aria-controls="chatbot-panel"
        aria-label={open ? "Close chat" : "Ask Pearl a question"}
        onClick={() => (open ? closeChat() : openChat())}
      >
        <Icon name={open ? "close" : "chat"} />
      </button>
    </div>
  );
}
