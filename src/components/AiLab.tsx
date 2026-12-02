
"use client";

import { useState, FormEvent } from "react";
import { Send, LoaderCircle, RotateCcw } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
  category?: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const suggestions = [
  "What is Kestrel?",
  "Explain its RAG architecture.",
  "How does its LangGraph workflow work?",
];

export default function AiLab() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(
    event?: FormEvent,
    suggestedQuery?: string
  ) {
    event?.preventDefault();

    const question = (suggestedQuery ?? query).trim();

    if (!question || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: question },
    ]);

    setQuery("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: question }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.detail || `Request failed (${response.status})`
        );
      }

      const data = await response.json();

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.answer,
          category: data.category,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reach Kestrel."
      );
    } finally {
      setLoading(false);
    }
  }

  function resetChat() {
    setMessages([]);
    setError("");
    setQuery("");
  }

  return (
    <div className="lab-terminal">
      <div className="terminal-bar">
        <span>
          <i /> <i /> <i />
        </span>

        <span>KESTREL / INTELLIGENCE INTERFACE</span>

        <button
          type="button"
          onClick={resetChat}
          disabled={loading}
          aria-label="Reset conversation"
          title="Reset conversation"
          className="terminal-reset"
        >
          <RotateCcw size={14} />
        </button>
      </div>

      <div className="terminal-content">
        <div className="terminal-muted">
          visitor@kestrel:~$ establish_connection
        </div>

        <div className="terminal-messages">
          {messages.length === 0 && (
            <div className="terminal-welcome">
              <p>
                Intelligence interface ready.
                <br />
                Ask me about architecture, implementation
                or engineering decisions.
              </p>

              <div className="terminal-suggestions">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(undefined, suggestion)}
                    disabled={loading}
                  >
                    <span>↳</span>
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`terminal-message ${message.role}`}
            >
              <div className="terminal-muted">
                {message.role === "user"
                  ? "visitor@kestrel:~$"
                  : `KESTREL RESPONSE / ${(message.category || "AI").toUpperCase()}`}
              </div>

              <p>{message.content}</p>
            </div>
          ))}

          {loading && (
            <div className="terminal-thinking">
              <LoaderCircle size={15} className="terminal-spinner" />
              Kestrel is processing your request...
            </div>
          )}

          {error && (
            <div className="terminal-error">
              SYSTEM ERROR: {error}
            </div>
          )}
        </div>

        <form
          className="terminal-form"
          onSubmit={(event) => sendMessage(event)}
        >
          <span className="terminal-muted">visitor@kestrel:~$</span>

          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask Kestrel anything..."
            aria-label="Ask Kestrel a question"
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !query.trim()}
            aria-label="Send message"
          >
            {loading ? (
              <LoaderCircle size={16} />
            ) : (
              <Send size={16} />
            )}
          </button>
        </form>

        <div className="terminal-system-note">
          <span>MODEL / GEMINI 3.5 FLASH LITE</span>
          <span>RAG + LANGGRAPH</span>
          <span>API / CONNECTED</span>
        </div>
      </div>
    </div>
  );
}
