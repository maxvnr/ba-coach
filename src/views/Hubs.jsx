import { useState } from "react";
import MockExam from "./MockExam.jsx";
import Practice from "./Practice.jsx";
import PetriSim from "./PetriSim.jsx";
import Formulas from "./Formulas.jsx";
import Insights from "./Insights.jsx";
import Overview from "./Overview.jsx";
import { Icon } from "../components/ui.jsx";

const TESTS = [
  ["mock", "Proeftentamen", "Simuleer het echte tentamen (40 vragen, getimed, met Leidse gokcorrectie).", "target"],
  ["practice", "Oneindig rekenen", "Oefen met steeds nieuwe getallen op matrices, Kappa, MRR, TF-IDF en α-algoritme.", "sparkles"],
  ["petri", "Petri Net simulator", "Klik zelf tokens door een Petri Net om enabling, firing en soundness te snappen.", "play"],
];

function Back({ onClick }) {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-6 print:hidden">
      <button onClick={onClick} className="inline-flex items-center gap-1.5 text-[13px] text-fg-3 hover:text-fg">
        <Icon name="arrowLeft" size={14} /> Terug
      </button>
    </div>
  );
}

/** "Toetsen": a calm choice screen with three cards. */
export function TestsHub({ state, setState, logReview }) {
  const [view, setView] = useState(null);
  if (view) {
    return (
      <div className="flex h-full flex-col">
        <Back onClick={() => setView(null)} />
        <div className="min-h-0 flex-1">
          {view === "mock" && <MockExam state={state} setState={setState} logReview={logReview} />}
          {view === "practice" && <Practice state={state} setState={setState} logReview={logReview} />}
          {view === "petri" && <PetriSim />}
        </div>
      </div>
    );
  }
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-16">
        <h1 className="text-[28px] font-semibold tracking-tight">Toetsen</h1>
        <p className="mt-1 text-[15px] text-fg-3">Test jezelf buiten de gewone leerstroom.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {TESTS.map(([k, title, text, icon]) => (
            <button key={k} onClick={() => setView(k)}
              className="group rounded-[var(--radius-card)] bg-surface p-6 text-left ring-1 ring-line transition-colors hover:bg-surface-2 hover:ring-line-strong">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-surface-2 text-fg-2 group-hover:text-fg"><Icon name={icon} size={20} /></div>
              <h2 className="mt-5 text-[17px] font-semibold tracking-tight">{title}</h2>
              <p className="mt-1.5 text-[14px] leading-relaxed text-fg-2">{text}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const PAGES = [
  ["formulas", "Formules & spiekbriefje", "Alle formules, instinkers en je printbare A4 met zwakke punten."],
  ["progress", "Voortgang & analyse", "Cijferprognose, kalibratie van je zekerheid en welke begrippen je verwisselt."],
  ["questions", "Alle vragen", "Doorblader alle vragen per college en open er één om direct te oefenen."],
];

/** "Overzicht": three sub-tabs with a one-line explanation each. */
export function OverviewHub({ state, revlog, openItem }) {
  const [page, setPage] = useState("formulas");
  const current = PAGES.find(([k]) => k === page);
  return (
    <div className="flex h-full flex-col">
      <div className="mx-auto w-full max-w-5xl px-6 pt-6 print:hidden">
        <div role="tablist" aria-label="Overzicht" className="inline-flex rounded-full bg-surface-2 p-1">
          {PAGES.map(([k, label]) => (
            <button key={k} role="tab" aria-selected={page === k} onClick={() => setPage(k)}
              className={`min-h-9 rounded-full px-4 text-[13px] font-medium transition-colors ${page === k ? "bg-surface-3 text-fg shadow-sm" : "text-fg-2 hover:text-fg"}`}>
              {label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[13px] text-fg-3">{current[2]}</p>
      </div>
      <div className="min-h-0 flex-1">
        {page === "formulas" && <Formulas state={state} />}
        {page === "progress" && <Insights state={state} revlog={revlog} openItem={openItem} />}
        {page === "questions" && <Overview state={state} openItem={openItem} />}
      </div>
    </div>
  );
}
