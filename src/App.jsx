import { useEffect, useMemo, useState } from "react";
import { buildItems, loadState, progressOf, saveState, stats, statusOf, STATUS_BAR, STATUS_LABEL } from "./lib/store.js";
import { dayPlan, fmtTime } from "./lib/plan.js";
import Study from "./views/Study.jsx";
import MockExam from "./views/MockExam.jsx";
import RedSlides from "./views/RedSlides.jsx";
import Overview from "./views/Overview.jsx";
import Settings from "./components/Settings.jsx";
import { Icon } from "./components/ui.jsx";

const TABS = [
  ["study", "Learn"],
  ["mock", "Mock exam"],
  ["red", "Red Slides"],
  ["overview", "All questions"],
];

function fmtDuration(ms) {
  if (ms <= 0) return "now";
  const h = Math.floor(ms / 3.6e6), m = Math.floor((ms % 3.6e6) / 6e4);
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [gemini, setGemini] = useState(null);
  const [state, setState] = useState(loadState);
  const [tab, setTab] = useState("study");
  const [forced, setForced] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [showSettings, setShowSettings] = useState(false);
  const [showPlan, setShowPlan] = useState(false);

  useEffect(() => {
    fetch("/api/data").then((r) => r.json()).then((j) => (j.error ? setError(j.error) : setData(j))).catch((e) => setError(e.message));
    fetch("/api/status").then((r) => r.json()).then(setGemini).catch(() => setGemini({ gemini: false }));
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => saveState(state), [state]);

  const items = useMemo(() => (data ? buildItems(data) : null), [data]);
  if (error) return <div className="p-10 text-bad">Failed to load: {error}</div>;
  if (!items) return <div className="grid h-full place-items-center text-fg-3">Loading…</div>;

  const s = stats(state, items);
  const left = state.examAt - now;
  const plan = dayPlan(state, items, s, now);
  const phaseText = plan.mode === "morning" ? "Morning round"
    : ["", "Phase 1 · Understand", "Phase 2 · Recall", "Phase 3 · Review & mock exam"][s.phase];
  const rColor = s.readiness >= 8 ? "text-ok" : s.readiness >= 5.5 ? "text-warn" : "text-fg";
  const current = plan.blocks.find((b) => now >= b.start && now < b.end) ?? plan.blocks[0];
  const upcoming = plan.blocks.find((b) => b.start > now && b !== current);
  const adviceColor = plan.advice.tone === "bad" ? "text-bad" : plan.advice.tone === "good" ? "text-ok" : "text-fg-2";

  const openItem = (id) => { setForced({ id, n: Date.now() }); setTab("study"); };

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-xl">
        <div className="flex h-16 items-center gap-4 px-6">
          <div className="flex items-center gap-2.5">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-accent-btn text-white"><Icon name="target" size={16} /></div>
            <span className="text-[15px] font-semibold tracking-tight">TOM Coach</span>
          </div>
          <nav aria-label="Sections" className="mx-auto flex rounded-full bg-surface-2 p-1">
            {TABS.map(([k, label]) => (
              <button key={k} onClick={() => setTab(k)} aria-current={tab === k ? "page" : undefined}
                className={`min-h-9 rounded-full px-4 text-[13px] font-medium transition-colors duration-200 ${tab === k ? "bg-surface-3 text-fg shadow-sm" : "text-fg-2 hover:text-fg"}`}>
                {label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <span className="mr-2 hidden items-center gap-1.5 text-[12px] text-fg-3 md:flex" title={gemini?.gemini ? `Coach: ${gemini.model}` : "Offline grader: add GEMINI_API_KEY to .env"}>
              <span className={`h-1.5 w-1.5 rounded-full ${gemini?.gemini ? "bg-ok" : "bg-warn"}`} />
              {gemini == null ? "…" : gemini.gemini ? "Gemini" : "Offline"}
            </span>
            <button onClick={() => setShowSettings(!showSettings)} aria-expanded={showSettings} aria-label="Settings"
              className={`grid h-11 w-11 place-items-center rounded-full transition-colors ${showSettings ? "bg-surface-2 text-fg" : "text-fg-2 hover:bg-surface-2 hover:text-fg"}`}>
              <Icon name="settings" size={19} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-10 gap-y-4 px-6 pb-4">
          <div className="flex items-baseline gap-2">
            <span className={`text-[44px] font-semibold leading-none tracking-tight tabular ${rColor}`}>{s.readiness.toFixed(1)}</span>
            <div className="text-[12px] leading-tight text-fg-3">Exam<br />readiness</div>
          </div>

          <div className="min-w-64 flex-1">
            <div className="flex gap-1" role="list" aria-label="Progress per question">
              {items.exam.map((i) => {
                const p = progressOf(state, i.id), st = statusOf(p);
                return (
                  <button key={i.id} role="listitem" onClick={() => openItem(i.id)}
                    aria-label={`${i.label}: ${STATUS_LABEL[st]}${p.mastery != null ? `, mastery ${p.mastery}` : ""}`}
                    title={`${i.label}: ${STATUS_LABEL[st]}${p.mastery != null ? ` · ${p.mastery}` : ""}`}
                    className={`h-1.5 flex-1 rounded-full transition-[transform,background-color] duration-200 hover:scale-y-[2] ${STATUS_BAR[st]}`} />
                );
              })}
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-fg-2">
              <span className="font-medium text-fg">{phaseText}</span>
              <Legend color="bg-surface-3" n={s.unseen} label="new" />
              <Legend color="bg-bad" n={s.weak} label="weak" />
              <Legend color="bg-warn" n={s.mid} label="almost" />
              <Legend color="bg-ok" n={s.ready} label="exam-ready" />
              <span className="text-fg-3">· exam in <span className="tabular text-fg-2">{fmtDuration(left)}</span></span>
            </div>
          </div>

          <button onClick={() => setShowPlan(!showPlan)} aria-expanded={showPlan}
            className="group flex min-h-11 items-center gap-3 rounded-2xl px-3 py-1.5 text-left transition-colors hover:bg-surface">
            <div className="text-[13px] leading-snug">
              {current && <div><span className="text-fg-3">Now </span><span className="font-medium">{current.label}</span><span className="tabular text-fg-3"> until {fmtTime(current.end)}</span></div>}
              {upcoming && <div className="text-fg-3">Then {upcoming.label} <span className="tabular">{fmtTime(upcoming.start)}</span></div>}
            </div>
            <Icon name="chevron" size={16} className={`text-fg-3 transition-transform duration-200 ${showPlan ? "rotate-180" : ""}`} />
          </button>
        </div>

        {showPlan && (
          <div className="animate-rise px-6 pb-4">
            <ol className="flex flex-wrap gap-1.5" aria-label="Day plan">
              {plan.blocks.map((b, i) => {
                const active = now >= b.start && now < b.end;
                const fixed = b.key === "fixed" || b.key === "sleep";
                const tone = b.late ? "bg-bad/10 ring-1 ring-bad/40" : active ? "bg-accent/12 ring-1 ring-accent/50"
                  : fixed ? "ring-1 ring-line ring-inset" : "bg-surface";
                return (
                  <li key={i} className={`rounded-xl px-3 py-2 text-[12px] ${tone}`}>
                    <div className="tabular text-fg-3">{fmtTime(b.start)}{b.end > b.start && ` – ${fmtTime(b.end)}`}</div>
                    <div className={`font-medium ${fixed ? "text-fg-2" : "text-fg"}`}>{b.label}</div>
                    {b.detail && <div className="text-fg-3">{b.detail}</div>}
                  </li>
                );
              })}
            </ol>
            <p className="mt-2 text-[12px] text-fg-3">
              Pace {plan.pace.newMin.toFixed(1)} min per new question, {plan.pace.reviewMin.toFixed(1)} per review
              {plan.pace.measuredNew + plan.pace.measuredReview < 4 ? " (default until you've answered a few)" : " (measured)"}.
            </p>
          </div>
        )}
        <p className={`px-6 pb-3 text-[13px] ${adviceColor}`}>{plan.advice.text}</p>

        {showSettings && <div className="px-6 pb-4"><Settings state={state} setState={setState} bonusCount={items.bonus.length} /></div>}
      </header>
      <main className="min-h-0 flex-1">
        {tab === "study" && <Study items={items} state={state} setState={setState} forced={forced} />}
        {tab === "mock" && <MockExam items={items} state={state} setState={setState} />}
        {tab === "red" && <RedSlides data={data} />}
        {tab === "overview" && <Overview items={items} state={state} openItem={openItem} />}
      </main>
    </div>
  );
}

function Legend({ color, n, label }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`h-2 w-2 rounded-full ${color}`} aria-hidden="true" />
      <span className="tabular text-fg">{n}</span> {label}
    </span>
  );
}
