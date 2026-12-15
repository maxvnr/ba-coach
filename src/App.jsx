import { useEffect, useState } from "react";
import { defaultState, loadState, saveState, stats } from "./lib/store.js";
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
        <div className="flex h-14 items-center gap-4 px-6">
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

        <div className="flex items-center gap-5 px-6 pb-3">
          <div className="flex shrink-0 items-baseline gap-1.5" title="Tentamenklaar telt volledig, 'wacht op herhaling' half">
            <span className={`text-[28px] font-semibold leading-none tracking-tight tabular ${rColor}`}>{s.readiness}%</span>
            <span className="text-[12px] text-fg-3">klaar</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex h-1.5 overflow-hidden rounded-full bg-surface-3" role="img"
              aria-label={`${s.exam_ready} tentamenklaar, ${s.learning} wacht op herhaling, ${s.weak} zwak, ${s.new} nieuw`}>
              {[["bg-ok", s.exam_ready], ["bg-warn", s.learning], ["bg-bad", s.weak]].map(([c, n]) =>
                n ? <div key={c} className={`${c} transition-[width] duration-500`} style={{ width: `${(n / s.total) * 100}%` }} /> : null)}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-fg-2" role="list" aria-label="Status van alle vragen">
              <Counter color="bg-surface-3" n={s.new} label="nieuw" title="Nog niet gezien" />
              <Counter color="bg-bad" n={s.weak} label="zwak" title="Fout beantwoord: komt over ~5 vragen terug" />
              <Counter color="bg-warn" n={s.learning} label="wacht op slaap/herhaling"
                title="1× goed: komt terug na een pauze of nachtrust"
                extra={s.dueNow ? <span className="font-medium text-accent">· {s.dueNow} nu due</span>
                  : s.nextDue ? <span className="text-fg-3">· eerste check {fmtClock(s.nextDue, now)}</span> : null} />
              <Counter color="bg-ok" n={s.exam_ready} label="tentamenklaar" title="In 2 gespreide sessies goed" />
              <span className="ml-auto text-fg-3">tentamen over <span className="tabular text-fg-2">{fmtLeft(state.examAt - now)}</span></span>
            </div>
          </div>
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

function Counter({ color, n, label, title, extra }) {
  return (
    <span role="listitem" title={title} className="inline-flex items-center gap-1.5">
      <span className={`h-2 w-2 shrink-0 rounded-full ${color}`} aria-hidden="true" />
      <span className="tabular font-medium text-fg">{n}</span> {label} {extra}
    </span>
  );
}

const fmtClock = (ts, now) => {
  const d = new Date(ts);
  const time = d.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
  return new Date(now).toDateString() === d.toDateString() ? time : `${d.toLocaleDateString("nl-NL", { weekday: "short" })} ${time}`;
};
