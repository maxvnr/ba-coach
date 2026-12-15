import { useEffect, useState } from "react";
import { defaultState, loadState, MODULE_NAMES, MODULES, progressOf, QUESTIONS, saveState, stats, statusOf, STATUS_BAR, STATUS_LABEL } from "./lib/store.js";
import Study from "./views/Study.jsx";
import MockExam from "./views/MockExam.jsx";
import Formulas from "./views/Formulas.jsx";
import Overview from "./views/Overview.jsx";
import { Icon } from "./components/ui.jsx";

const TABS = [
  ["study", "Leren"],
  ["mock", "Proeftentamen"],
  ["formulas", "Formules"],
  ["overview", "Alle vragen"],
];

function fmtLeft(ms) {
  if (ms <= 0) return "nu";
  const d = Math.floor(ms / 8.64e7), h = Math.floor((ms % 8.64e7) / 3.6e6), m = Math.floor((ms % 3.6e6) / 6e4);
  return d ? `${d}d ${h}u` : `${h}u ${String(m).padStart(2, "0")}m`;
}

function toLocalInput(ts) {
  const off = new Date(ts).getTimezoneOffset() * 60000;
  return new Date(ts - off).toISOString().slice(0, 16);
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [tab, setTab] = useState("study");
  const [forced, setForced] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => saveState(state), [state]);

  const s = stats(state, "all", now);
  const openItem = (id) => { setForced({ id, n: Date.now() }); setTab("study"); };
  const rColor = s.readiness >= 80 ? "text-ok" : s.readiness >= 50 ? "text-warn" : "text-fg";

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-xl print:hidden">
        <div className="flex h-16 items-center gap-4 px-6">
          <div className="flex items-center gap-2.5">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-accent-btn text-white"><Icon name="target" size={16} /></div>
            <span className="text-[15px] font-semibold tracking-tight">BA Coach</span>
          </div>
          <nav aria-label="Onderdelen" className="mx-auto flex rounded-full bg-surface-2 p-1">
            {TABS.map(([k, label]) => (
              <button key={k} onClick={() => setTab(k)} aria-current={tab === k ? "page" : undefined}
                className={`min-h-9 rounded-full px-4 text-[13px] font-medium transition-colors duration-200 ${tab === k ? "bg-surface-3 text-fg shadow-sm" : "text-fg-2 hover:text-fg"}`}>
                {label}
              </button>
            ))}
          </nav>
          <button onClick={() => setShowSettings(!showSettings)} aria-expanded={showSettings} aria-label="Instellingen"
            className={`grid h-11 w-11 place-items-center rounded-full transition-colors ${showSettings ? "bg-surface-2 text-fg" : "text-fg-2 hover:bg-surface-2 hover:text-fg"}`}>
            <Icon name="settings" size={19} />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-6 pb-4">
          <div className="flex items-baseline gap-2">
            <span className={`text-[40px] font-semibold leading-none tracking-tight tabular ${rColor}`}>{s.readiness}%</span>
            <div className="text-[12px] leading-tight text-fg-3">tentamen-<br />klaar</div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-4" role="list" aria-label="Status van alle vragen">
            <Counter color="bg-surface-3" n={s.new} label="Nieuw" sub="nog niet gezien" />
            <Counter color="bg-bad" n={s.weak} label="Zwak" sub="fout · komt over ~5 vragen terug" />
            <Counter color="bg-warn" n={s.learning} label="Wacht op slaap/herhaling"
              sub={s.dueNow ? `${s.dueNow} nu due` : s.nextDue ? `eerste check ${fmtClock(s.nextDue, now)}` : "1× goed, wordt due na pauze"} highlight={s.dueNow > 0} />
            <Counter color="bg-ok" n={s.exam_ready} label="Tentamenklaar" sub="2 gespreide sessies goed" />
          </div>
          <ModuleBars state={state} now={now} />
        </div>
        <div className="flex items-center gap-4 px-6 pb-4">
          <div className="flex flex-1 gap-[2px]" role="list" aria-label="Voortgang per vraag">
            {QUESTIONS.map((q) => {
              const st = statusOf(progressOf(state, q.id));
              return (
                <button key={q.id} role="listitem" onClick={() => openItem(q.id)} aria-label={`${q.id}: ${STATUS_LABEL[st]}`} title={`${q.id} · ${MODULE_NAMES[q.module]?.split(" · ")[0]}: ${STATUS_LABEL[st]}`}
                  className={`h-2 flex-1 rounded-sm transition-transform duration-150 hover:scale-y-[1.8] ${STATUS_BAR[st]}`} />
              );
            })}
          </div>
          <span className="shrink-0 text-[13px] text-fg-3">tentamen over <span className="tabular text-fg-2">{fmtLeft(state.examAt - now)}</span></span>
        </div>

        {showSettings && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-6 pb-4 text-[14px]">
            <label className="flex items-center gap-2 text-fg-2">Tentamen:
              <input type="datetime-local" value={toLocalInput(state.examAt)} className="rounded bg-surface-2 px-2 py-1 text-fg"
                onChange={(e) => e.target.value && setState((x) => ({ ...x, examAt: new Date(e.target.value).getTime() }))} />
            </label>
            <button className="text-bad hover:underline"
              onClick={() => confirm("Alle voortgang wissen? Dit kan niet ongedaan worden.") && setState({ ...defaultState(), examAt: state.examAt })}>
              Voortgang wissen
            </button>
            <span className="text-fg-3">Voortgang staat alleen in deze browser (localStorage).</span>
          </div>
        )}
      </header>
      <main className="min-h-0 flex-1">
        {tab === "study" && <Study state={state} setState={setState} forced={forced} />}
        {tab === "mock" && <MockExam state={state} setState={setState} />}
        {tab === "formulas" && <Formulas />}
        {tab === "overview" && <Overview state={state} openItem={openItem} />}
      </main>
    </div>
  );
}

function ModuleBars({ state, now }) {
  return (
    <div className="hidden grid-cols-3 gap-x-4 gap-y-1.5 xl:grid" aria-label="Voortgang per module">
      {MODULES.map((m) => {
        const s = stats(state, m, now);
        return (
          <div key={m} className="w-28 text-[11px] text-fg-3" title={MODULE_NAMES[m]}>
            <div className="flex justify-between"><span>{m}</span><span className="tabular">{s.exam_ready}/{s.total}</span></div>
            <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-surface-3"><div className="h-full rounded-full bg-ok" style={{ width: `${s.readiness}%` }} /></div>
          </div>
        );
      })}
    </div>
  );
}

function Counter({ color, n, label, sub, highlight }) {
  return (
    <div role="listitem" className={`rounded-xl px-3 py-2 ${highlight ? "bg-accent/10 ring-1 ring-accent/40" : "bg-surface"}`}>
      <div className="flex items-center gap-1.5 text-[12px] text-fg-2">
        <span className={`h-2 w-2 shrink-0 rounded-full ${color}`} aria-hidden="true" />{label}
      </div>
      <div className="text-[22px] font-semibold leading-tight tabular">{n}</div>
      <div className={`text-[11px] leading-tight ${highlight ? "text-accent" : "text-fg-3"}`}>{sub}</div>
    </div>
  );
}

const fmtClock = (ts, now) => {
  const d = new Date(ts);
  const time = d.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
  return new Date(now).toDateString() === d.toDateString() ? time : `${d.toLocaleDateString("nl-NL", { weekday: "short" })} ${time}`;
};
