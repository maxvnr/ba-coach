import { useCallback, useEffect, useMemo, useState } from "react";
import { stats } from "./lib/store.js";
import { COURSE_ID } from "./lib/course.js";
import { revlogAdd } from "./lib/db.js";
import { flushState, saveState } from "./lib/persistence.js";
import Settings from "./components/Settings.jsx";
import Study from "./views/Study.jsx";
import MockExam from "./views/MockExam.jsx";
import Formulas from "./views/Formulas.jsx";
import Overview from "./views/Overview.jsx";
import Practice from "./views/Practice.jsx";
import PetriSim from "./views/PetriSim.jsx";
import Analytics from "./views/Analytics.jsx";
import { QUESTIONS } from "./lib/store.js";
import { brier, expectedGrade } from "./lib/analytics.js";
import { Icon } from "./components/ui.jsx";

const TABS = [
  ["study", "Leren"],
  ["mock", "Proeftentamen"],
  ["practice", "Oneindig oefenen"],
  ["petri", "Petri-sim"],
  ["analytics", "Analyse"],
  ["formulas", "Formules"],
  ["overview", "Alle vragen"],
];

function fmtLeft(ms) {
  if (ms <= 0) return "nu";
  const d = Math.floor(ms / 8.64e7), h = Math.floor((ms % 8.64e7) / 3.6e6), m = Math.floor((ms % 3.6e6) / 6e4);
  return d ? `${d}d ${h}u` : `${h}u ${String(m).padStart(2, "0")}m`;
}

export default function App({ courses, initialState, initialRevlog, storage, migratedFrom }) {
  const [state, setState] = useState(initialState);
  const [revlog, setRevlog] = useState(initialRevlog);
  const [notice, setNotice] = useState(migratedFrom
    ? `Je voortgang is overgezet naar de nieuwe opslag: ${migratedFrom.items} vragen en ${migratedFrom.reviews} eerdere antwoorden. De oude gegevens zijn bewaard.`
    : null);
  const [tab, setTab] = useState("study");
  const [forced, setForced] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => saveState(COURSE_ID, state), [state]);
  useEffect(() => {
    const flush = () => flushState(COURSE_ID);
    window.addEventListener("pagehide", flush);
    return () => window.removeEventListener("pagehide", flush);
  }, []);

  /** Append one answer to the review log (memory + IndexedDB). */
  const logReview = useCallback((entry) => {
    const e = { ts: Date.now(), courseId: COURSE_ID, ...entry };
    setRevlog((r) => [...r, e]);
    revlogAdd(e);
  }, []);

  const s = stats(state, "all", now);
  const grade = expectedGrade(QUESTIONS, state.items, state.examAt);
  const cal = useMemo(() => brier(revlog), [revlog]);
  const openItem = (id) => { setForced({ id, n: Date.now() }); setTab("study"); };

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
          <button onClick={() => setTab("analytics")} className="flex shrink-0 items-baseline gap-1.5 rounded-lg text-left hover:opacity-80"
            title={`Verwacht Leids cijfer donderdag 12:00 (kennisdrempel ${grade.threshold.toFixed(1)}, cesuur 55% ${grade.cesuur.toFixed(1)}), uit de FSRS-6-projectie en de gokkans`}>
            <span className={`text-[28px] font-semibold leading-none tracking-tight tabular ${grade.threshold >= 8 ? "text-ok" : grade.threshold >= 5.5 ? "text-warn" : "text-bad"}`}>{grade.threshold.toFixed(1)}</span>
            <span className="text-[12px] leading-tight text-fg-3">verwacht<br />cijfer</span>
          </button>
          <div className="hidden shrink-0 text-[12px] leading-tight text-fg-3 lg:block" title="Hoe vaak je goed zit als je 'Zeker' kiest">
            <div><span className="tabular text-fg-2">{s.readiness}%</span> klaar</div>
            <div className={cal.overconfident ? "font-medium text-red-term" : ""}>Zeker-score {cal.levels?.[3]?.n ? `${Math.round(cal.levels[3].acc * 100)}%` : "–"} · doel &gt;80%</div>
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

        {showSettings && <Settings state={state} setState={setState} revlog={revlog} setRevlog={setRevlog} courses={courses} storage={storage} />}
        {notice && (
          <div className="flex items-center gap-3 bg-accent/10 px-6 py-2 text-[13px] text-accent" role="status">
            <span>{notice}</span>
            <button className="ml-auto underline" onClick={() => setNotice(null)}>Sluiten</button>
          </div>
        )}
      </header>
      <main className="min-h-0 flex-1">
        {tab === "study" && <Study state={state} setState={setState} forced={forced} logReview={logReview} revlog={revlog} />}
        {tab === "mock" && <MockExam state={state} setState={setState} logReview={logReview} />}
        {tab === "practice" && <Practice logReview={logReview} state={state} setState={setState} />}
        {tab === "petri" && <PetriSim />}
        {tab === "analytics" && <Analytics state={state} revlog={revlog} openItem={openItem} />}
        {tab === "formulas" && <Formulas state={state} />}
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
