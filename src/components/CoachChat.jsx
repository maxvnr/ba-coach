import { useEffect, useRef, useState } from "react";
import { explain } from "../lib/api.js";
import { Icon, Md } from "./ui.jsx";

export default function CoachChat({ item, state, setState, trigger }) {
  const [open, setOpen] = useState(() => window.innerWidth >= 1200);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  const msgs = state.chats[item.id] || [];

  const setMsgs = (fn) =>
    setState((s) => ({ ...s, chats: { ...s.chats, [item.id]: fn(s.chats[item.id] || []) } }));

  const send = async (text) => {
    if (!text.trim() || busy) return;
    setOpen(true);
    setInput("");
    const history = msgs;
    setMsgs((m) => [...m, { role: "user", text }]);
    setBusy(true);
    try {
      const r = await explain(item, text, history);
      setMsgs((m) => [...m, { role: "model", text: r.text }]);
    } catch (e) {
      setMsgs((m) => [...m, { role: "model", text: `⚠️ ${e.message}` }]);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => { if (trigger) send(trigger.text); }, [trigger?.n]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs.length, busy]);

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} aria-label="Open coach chat"
        className="m-3 grid h-11 w-11 place-items-center self-start rounded-full text-fg-2 hover:bg-surface-2 hover:text-fg">
        <Icon name="panel" size={19} />
      </button>
    );
  }
  return (
    <aside aria-label="Coach chat" className="flex w-[380px] shrink-0 flex-col border-l border-line bg-surface/40">
      <div className="flex h-14 items-center justify-between px-5">
        <div className="text-[15px] font-semibold tracking-tight">Coach <span className="font-normal text-fg-3">· {item.label}</span></div>
        <button onClick={() => setOpen(false)} aria-label="Close coach chat" className="grid h-11 w-11 place-items-center rounded-full text-fg-3 hover:bg-surface-2 hover:text-fg">
          <Icon name="x" size={17} />
        </button>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto px-5 pb-4 text-[15px]" aria-live="polite">
        {msgs.length === 0 && (
          <div>
            <p className="text-fg-3">Ask anything about this question.</p>
            <div className="mt-4 flex flex-col gap-2">
              {["Explain this more simply, with a concrete real-world example.", "Give me a memory aid for all the keywords.", "What is the difference with a similar concept?"].map((q) => (
                <button key={q} onClick={() => send(q)}
                  className="min-h-11 rounded-2xl bg-surface-2 px-4 py-2.5 text-left text-[14px] text-fg-2 transition-colors hover:bg-surface-3 hover:text-fg">{q}</button>
              ))}
            </div>
          </div>
        )}
        {msgs.map((m, i) => (
          m.role === "user"
            ? <div key={i} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-accent-btn px-4 py-2.5 text-white">{m.text}</div>
            : <Md key={i} text={m.text} className="text-fg [&_p]:my-2" />
        ))}
        {busy && <div className="flex gap-1 py-2" aria-label="Coach is thinking">{[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-fg-3" style={{ animationDelay: `${d * 150}ms` }} />)}</div>}
        <div ref={endRef} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="p-4">
        <div className="flex items-center gap-2 rounded-full bg-surface-2 pl-4 pr-1.5 ring-1 ring-line focus-within:ring-2 focus-within:ring-accent">
          <label htmlFor="coach-input" className="sr-only">Message to the coach</label>
          <input id="coach-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask the coach…"
            className="min-h-11 flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-fg-3 focus-visible:outline-none" />
          <button type="submit" disabled={!input.trim() || busy} aria-label="Send"
            className="grid h-8 w-8 place-items-center rounded-full bg-accent-btn text-white disabled:bg-surface-3 disabled:text-fg-3">
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </form>
    </aside>
  );
}
