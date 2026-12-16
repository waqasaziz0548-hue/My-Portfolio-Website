import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { askAssistant } from "../../services/api";
const HINTS = [
  "What projects has Waqas built?",
  "Which technologies does he use?",
  "Is he available for internships?",
];
export default function AIChatWindow() {
  const [msgs, setMsgs] = useState([
    {
      role: "assistant",
      content:
        "Hi! Ask me anything about Waqas\u2019s skills, projects or education.",
    },
  ]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const end = useRef();
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [msgs, busy]);
  const send = async (m) => {
    const message = (m ?? text).trim();
    if (!message || busy) return;
    const history = msgs.slice(-8);
    setMsgs((x) => [...x, { role: "user", content: message }]);
    setText("");
    setErr("");
    setBusy(true);
    try {
      const r = await askAssistant(message, history);
      setMsgs((x) => [...x, { role: "assistant", content: r.reply }]);
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="glass chat">
      <div className="chat-log" role="log" aria-live="polite">
        {msgs.map((m, i) => (
          <p key={i} className={`bubble ${m.role}`}>
            {m.content}
          </p>
        ))}
        {busy && <p className="bubble assistant typing">Thinking…</p>}
        {err && (
          <p className="error" role="alert">
            {err}
          </p>
        )}
        <div ref={end} />
      </div>
      <div className="hints">
        {HINTS.map((h) => (
          <button
            key={h}
            className="chip-btn"
            onClick={() => send(h)}
            disabled={busy}
          >
            {h}
          </button>
        ))}
      </div>
      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <label htmlFor="chat" className="sr">
          Message
        </label>
        <input
          id="chat"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask about my work…"
          maxLength={500}
        />
        <button
          className="btn btn-primary"
          disabled={busy || !text.trim()}
          aria-label="Send"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
