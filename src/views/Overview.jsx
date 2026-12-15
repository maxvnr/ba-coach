import { useState } from "react";
import { FILTERS, inFilter, MODULE_NAMES, MODULES, progressOf, QUESTIONS, statusOf, STATUS_CHIP, STATUS_LABEL } from "../lib/store.js";

export default function Overview({ state, openItem }) {
  const [filter, setFilter] = useState("all");
  const [status, setStatus] = useState("any");
  const pool = QUESTIONS.filter((q) => inFilter(q, filter) && (status === "any" || statusOf(progressOf(state, q.id)) === status));
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-10">
        <h1 className="text-[34px] font-semibold tracking-tight">Alle vragen</h1>
        <p className="mt-2 text-[15px] text-fg-2">Klik een vraag om hem direct te oefenen.</p>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {FILTERS.map(([k, label]) => (
            <button key={k} onClick={() => setFilter(k)} aria-pressed={filter === k}
              className={`min-h-9 rounded-full px-3.5 text-[13px] font-medium ${filter === k ? "bg-accent-btn text-white" : "bg-surface-2 text-fg-2 hover:text-fg"}`}>{label}</button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[["any", "Elke status"], ...Object.entries(STATUS_LABEL)].map(([k, label]) => (
            <button key={k} onClick={() => setStatus(k)} aria-pressed={status === k}
              className={`min-h-8 rounded-full px-3 text-[12px] font-medium ${status === k ? "bg-surface-3 text-fg" : "text-fg-3 hover:text-fg"}`}>{label}</button>
          ))}
        </div>
        {MODULES.map((m) => {
          const qs = pool.filter((q) => q.module === m);
          if (!qs.length) return null;
          return (
            <section key={m} className="mt-10">
              <h2 className="mb-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-fg-3">{MODULE_NAMES[m]} · {qs.length}</h2>
              <ul className="divide-y divide-line rounded-2xl bg-surface ring-1 ring-line">
                {qs.map((q) => {
                  const st = statusOf(progressOf(state, q.id));
                  return (
                    <li key={q.id}>
                      <button onClick={() => openItem(q.id)} className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-surface-2">
                        <span className="w-10 shrink-0 pt-0.5 text-[12px] text-fg-3 tabular">{q.id}</span>
                        <span className="flex-1 text-[15px] leading-snug">{q.question.split("\n")[0]}</span>
                        <span className="flex shrink-0 gap-1.5">
                          {q.type === "multi" && <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] text-accent">multi</span>}
                          {q.calc && <span className="rounded-full bg-warn/12 px-2 py-0.5 text-[11px] text-warn">reken</span>}
                          <span className={`rounded-full px-2 py-0.5 text-[11px] ${STATUS_CHIP[st]}`}>{STATUS_LABEL[st]}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
