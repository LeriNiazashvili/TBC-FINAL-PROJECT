import { useEffect, useRef, useState } from "react";
import { aiApi } from "../api/services";
import { getErrorMessage } from "../utils/errors";
import { Alert } from "./ui";

const SUGGESTIONS = ["რა უნდა ვისწავლო პირველ რიგში?", "მაჩვენე ერთი მარტივი სავარჯიშო", "რა არის ყველაზე რთული ამ პროფესიაში?"];

// AI მენტორი: კითხვები იგზავნება ბექზე, ბექი კი Gemini-ს უკავშირდება
export default function ChatBox({ topic }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  const send = async (content) => {
    const message = content.trim();
    if (!message || loading) return;

    const history = messages.map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setText("");
    setError("");
    setLoading(true);

    try {
      const res = await aiApi.chat({ message, history, topic });
      setMessages((prev) => [...prev, { role: "model", text: res.reply }]);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send(text);
  };

  return (
    <section className="card" aria-label="AI მენტორი">
      <h2 className="text-lg">AI მენტორი</h2>
      <p className="mb-3 text-sm text-slate-600">დაუსვი კითხვა თემაზე: {topic}</p>

      <div className="mb-3 max-h-80 min-h-32 space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-3" aria-live="polite">
        {messages.length === 0 && !loading && (
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-brand-100 bg-white px-3 py-1.5 text-xs text-brand-700 hover:bg-brand-50">
                {s}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${m.role === "user" ? "bg-brand-600 text-white" : "border border-brand-100 bg-white text-slate-800"}`}>
              {m.text}
            </p>
          </div>
        ))}
        {loading && <p className="text-sm text-slate-500">AI მენტორი წერს პასუხს...</p>}
        <div ref={endRef} />
      </div>

      {error && (
        <div className="mb-3">
          <Alert>{error}</Alert>
        </div>
      )}

      <form onSubmit={onSubmit} className="flex gap-2">
        <label htmlFor="chat-input" className="sr-only">შენი კითხვა</label>
        <input id="chat-input" className="input" value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="დაწერე კითხვა..." />
        <button type="submit" className="btn-primary shrink-0" disabled={loading || !text.trim()}>
          გაგზავნა
        </button>
      </form>
    </section>
  );
}
