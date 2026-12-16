import { useCallback, useEffect, useState } from "react";
import { COURSE_ID } from "./lib/course.js";
import { revlogAdd } from "./lib/db.js";
import { flushState, saveState } from "./lib/persistence.js";
import Settings from "./components/Settings.jsx";
import Study from "./views/Study.jsx";
import { OverviewHub, TestsHub } from "./views/Hubs.jsx";
import { Icon } from "./components/ui.jsx";

const TABS = [
  ["study", "Leren"],
  ["tests", "Toetsen"],
  ["overview", "Overzicht"],
];

export default function App({ courses, initialState, initialRevlog, storage, migratedFrom }) {
  const [state, setState] = useState(initialState);
  const [revlog, setRevlog] = useState(initialRevlog);
  const [notice, setNotice] = useState(migratedFrom
    ? `Je voortgang is overgezet naar de nieuwe opslag: ${migratedFrom.items} vragen en ${migratedFrom.reviews} eerdere antwoorden. De oude gegevens zijn bewaard.`
    : null);
  const [tab, setTab] = useState("study");
  const [forced, setForced] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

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
                className={`min-h-9 rounded-full px-5 text-[13px] font-medium transition-colors duration-200 ${tab === k ? "bg-surface-3 text-fg shadow-sm" : "text-fg-2 hover:text-fg"}`}>
                {label}
              </button>
            ))}
          </nav>
          <button onClick={() => setShowSettings(!showSettings)} aria-expanded={showSettings} aria-label="Instellingen en back-up"
            className={`grid h-11 w-11 place-items-center rounded-full transition-colors ${showSettings ? "bg-surface-2 text-fg" : "text-fg-2 hover:bg-surface-2 hover:text-fg"}`}>
            <Icon name="settings" size={19} />
          </button>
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
        {tab === "tests" && <TestsHub state={state} setState={setState} logReview={logReview} />}
        {tab === "overview" && <OverviewHub state={state} revlog={revlog} openItem={openItem} />}
      </main>
    </div>
  );
}
