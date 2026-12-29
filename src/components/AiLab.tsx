
"use client";

import { useState, FormEvent } from "react";
import { Send, LoaderCircle, RotateCcw, Sparkles, Bot } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
  category?: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const suggestions = [
  {
    title: "About Kestrel",
    description: "Explore the system and its capabilities.",
    query: "What is Kestrel?",
  },
  {
    title: "RAG Architecture",
    description: "Understand retrieval and context engineering.",
    query: "Explain Kestrel RAG architecture.",
  },
  {
    title: "Agent Workflow",
    description: "Explore the LangGraph execution flow.",
    query: "Explain Kestrel's LangGraph workflow.",
  },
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
        headers: { "Content-Type": "application/json" },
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
        err instanceof Error ? err.message : "Unable to reach Kestrel."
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
    <section className="ai-console">
      <header className="ai-console-header">
        <div className="ai-console-brand">
          <div className="ai-console-icon">
            <Sparkles size={18} />
          </div>
          <div>
            <h3>Kestrel Intelligence</h3>
            <span>AI ENGINEERING ASSISTANT</span>
          </div>
        </div>

        <div className="ai-console-actions">
          <span className="ai-console-status">
            <i />
            SYSTEM ONLINE
          </span>
          <button
            type="button"
            onClick={resetChat}
            disabled={loading}
            aria-label="Reset conversation"
            title="Reset conversation"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </header>

      <div className="ai-console-body">
        {messages.length === 0 ? (
          <div className="ai-console-welcome">
            <div className="ai-welcome-symbol">
              <Bot size={27} />
            </div>

            <span className="ai-eyebrow">INTELLIGENCE INTERFACE / 001</span>

            <h2>
              Engineering knowledge,
              <br />
              <span>at your fingertips.</span>
            </h2>

            <p>
              I'm Kestrel, an AI engineering digital twin.
              Ask me about my architecture, projects,
              technical decisions or implementation.
            </p>

            <div className="ai-suggestion-grid">
              {suggestions.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => sendMessage(undefined, item.query)}
                  disabled={loading}
                >
                  <span>{item.title}</span>
                  <p>{item.description}</p>
                  <span className="ai-suggestion-arrow">↗</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="ai-conversation">
            {messages.map((message, index) => (
              <article
                key={index}
                className={`ai-message ${message.role}`}
              >
                <div className="ai-message-label">
                  {message.role === "user"
                    ? "YOU"
                    : `KESTREL / ${(message.category || "AI").toUpperCase()}`}
                </div>
                <div className="ai-message-content">
                  {message.content}
                </div>
              </article>
            ))}

            {loading && (
              <div className="ai-loading">
                <LoaderCircle size={17} className="ai-spinner" />
                <span>Thinking through your request...</span>
              </div>
            )}

            {error && (
              <div className="ai-error">
                <strong>Connection error</strong>
                <p>{error}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="ai-console-footer">
        <form
          className="ai-input-area"
          onSubmit={(event) => sendMessage(event)}
        >
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask about architecture, AI systems, projects..."
            aria-label="Ask Kestrel a question"
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !query.trim()}
            aria-label="Send message"
          >
            {loading ? (
              <LoaderCircle size={18} className="ai-spinner" />
            ) : (
              <Send size={18} />
            )}
          </button>
        </form>

        <div className="ai-console-meta">
          <span>GEMINI 3.5 FLASH LITE</span>
          <span>LANGGRAPH + RAG</span>
          <span>FASTAPI</span>
        </div>
      </footer>
    </section>
  );
}
