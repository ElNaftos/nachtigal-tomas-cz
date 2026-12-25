"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const starters = [
  "S čím mi Tomáš může pomoci?",
  "Jaké weby už vytvořil?",
  "Jak probíhá spolupráce?",
];

function createMessage(role: ChatMessage["role"], content: string): ChatMessage {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    role,
    content,
  };
}

function displayMessage(message: ChatMessage) {
  if (message.role === "user") return message.content;
  return message.content
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/^\s*[*-]\s+/gm, "• ")
    .replace(/`([^`]+)`/g, "$1");
}

export function PortfolioChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const transcriptRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    if (!transcriptRef.current || messages.length === 0) return;
    transcriptRef.current.scrollTo({
      top: transcriptRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || isLoading) return;

    const userMessage = createMessage("user", question);
    const assistantMessage = createMessage("assistant", "");
    const conversation = [...messages, userMessage];

    setMessages([...conversation, assistantMessage]);
    setInput("");
    setError("");
    setIsLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: conversation.map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(payload?.error || "Odpověď se nepodařilo načíst.");
      }

      if (!response.body) throw new Error("Odpověď se nepodařilo načíst.");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages((current) =>
          current.map((message) =>
            message.id === assistantMessage.id
              ? { ...message, content: answer }
              : message,
          ),
        );
      }

      answer += decoder.decode();
      if (!answer.trim()) throw new Error("Asistent nevrátil žádnou odpověď.");
    } catch (requestError) {
      if (controller.signal.aborted) return;
      setMessages((current) =>
        current.filter((message) => message.id !== assistantMessage.id),
      );
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Odpověď se nepodařilo načíst.",
      );
    } finally {
      if (!controller.signal.aborted) setIsLoading(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send(input);
    }
  }

  return (
    <section className="portfolio-chat" id="chat" aria-labelledby="portfolio-chat-title">
      <div className="portfolio-chat__heading">
        <p className="eyebrow">Portfolio asistent</p>
        <h2 id="portfolio-chat-title">
          Zeptejte se na <em>mou práci.</em>
        </h2>
        <p>
          Rychlá odpověď z ověřených informací na tomto webu. Bez domýšlení a
          bez procházení vašich dat.
        </p>
      </div>

      <div className="portfolio-chat__panel">
        <div
          className="portfolio-chat__transcript"
          ref={transcriptRef}
          aria-live="polite"
          aria-busy={isLoading}
        >
          {messages.length === 0 ? (
            <div className="portfolio-chat__welcome">
              <strong>Dobrý den.</strong>
              <p>Zeptejte se na projekty, služby nebo průběh spolupráce.</p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                className="portfolio-chat__message"
                data-role={message.role}
                key={message.id}
              >
                <small>{message.role === "user" ? "Vy" : "Asistent"}</small>
                <p>
                  {displayMessage(message) || (
                    <span className="portfolio-chat__typing" aria-label="Asistent píše">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </p>
              </div>
            ))
          )}
        </div>

        {messages.length === 0 && (
          <div className="portfolio-chat__starters" aria-label="Navržené otázky">
            {starters.map((starter) => (
              <button
                type="button"
                key={starter}
                onClick={() => void send(starter)}
                disabled={isLoading}
              >
                {starter}
              </button>
            ))}
          </div>
        )}

        <form className="portfolio-chat__form" onSubmit={submit}>
          <label htmlFor="portfolio-chat-question">Vaše otázka</label>
          <div>
            <textarea
              id="portfolio-chat-question"
              rows={1}
              maxLength={800}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              placeholder="Napište, co vás zajímá…"
            />
            <button type="submit" disabled={isLoading || !input.trim()}>
              {isLoading ? "Píšu…" : "Odeslat"}
            </button>
          </div>
        </form>

        {error && <p className="portfolio-chat__error" role="alert">{error}</p>}
        <p className="portfolio-chat__note">
          AI může udělat chybu. Pro nabídku a závazné informace mi napište přímo.
        </p>
      </div>
    </section>
  );
}
