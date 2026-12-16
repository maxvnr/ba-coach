import { useEffect, useRef, useState } from "react";
import { generate, GENERATORS } from "../lib/generators.js";
import { grade, shuffledOrder } from "../lib/store.js";
import { cbmPoints } from "../lib/schedule.js";
import QuestionView, { CalcHint, CbmButtons, Explanation, TypeBadges } from "../components/QuestionView.jsx";
import MatrixView from "../components/MatrixView.jsx";
import ScratchPanel from "../components/ScratchPanel.jsx";
import { ResultBanner } from "./Study.jsx";
import { Btn, Kbd } from "../components/ui.jsx";

/** "Oneindig oefenen": endless procedurally generated tasks; logged in the revlog, outside the schedule. */
export default function Practice({ logReview, state, setState }) {
  const [type, setType] = useState("mix");
  const [q, setQ] = useState(() => generate("mix"));
  const [order, setOrder] = useState(() => shuffledOrder(q));
  const [selected, setSelected] = useState([]);
  const [cbm, setCbm] = useState(2);
  const [outcome, setOutcome] = useState(null);
  const [scratch, setScratch] = useState(false);
  const [tally, setTally] = useState({});
  const shownAt = useRef(Date.now());

  const fresh = (t = type) => {
    const nq = generate(t);
    setQ(nq);
    setOrder(shuffledOrder(nq));
    setSelected([]);
    setCbm(2);
    setOutcome(null);
    shownAt.current = Date.now();
  };
  const choose = (t) => { setType(t); fresh(t); };
  const submit = () => {
    if (outcome || !selected.length) return;
    const result = grade(q, selected);
    const rt = Math.round((Date.now() - shownAt.current) / 100) / 10;
    logReview({ questionId: `gen:${q.genType}`, generated: true, correct: result.exact, score: result.score, cbm, responseTimeSec: rt, selectedOptions: selected, mock: false });
    setTally((t) => ({ ...t, [q.genType]: { n: (t[q.genType]?.n ?? 0) + 1, ok: (t[q.genType]?.ok ?? 0) + (result.exact ? 1 : 0) } }));
    setOutcome({ result, points: cbmPoints(cbm, result.exact) });
  };

  useEffect(() => {
    const onKey = (e) => {
      if (["TEXTAREA", "INPUT", "SELECT"].includes(document.activeElement?.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "s") { e.preventDefault(); setScratch((v) => !v); return; }
      if (outcome) { if (k === "enter" || k === "n") { e.preventDefault(); fresh(); } return; }
      const n = Number(e.key);
      if (n >= 1 && n <= order.length) { e.preventDefault(); setSelected([order[n - 1]]); }
      else if (k === "z") setCbm(1); else if (k === "x") setCbm(2); else if (k === "c") setCbm(3);
      else if (k === "enter" || k === " ") { e.preventDefault(); submit(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-3xl px-6 pb-28 pt-8">
        <h1 className="text-[28px] font-semibold tracking-tight">Oneindig oefenen</h1>
        <p className="mt-1 text-[14px] text-fg-2">Elke opgave wordt ter plekke gegenereerd, met afleiders uit echte rekenfouten. Telt niet mee in je planning, wel in je antwoordlogboek.</p>
        <div className="mt-4 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Soort opgave">
          {[["mix", "Mix van alles"], ...Object.entries(GENERATORS).map(([k, g]) => [k, g.label])].map(([k, label]) => (
            <button key={k} role="radio" aria-checked={type === k} onClick={() => choose(k)}
              className={`min-h-9 rounded-full px-3.5 text-[13px] font-medium ${type === k ? "bg-accent-btn text-white" : "bg-surface-2 text-fg-2 hover:text-fg"}`}>
              {label}{tally[k] && <span className="ml-1 tabular opacity-75">{tally[k].ok}/{tally[k].n}</span>}
            </button>
          ))}
        </div>
        <label className="mt-3 flex items-center gap-2 text-[13px] text-fg-3">
          <input type="checkbox" checked={!!state.includeGenerated} onChange={(e) => setState((s) => ({ ...s, includeGenerated: e.target.checked }))} />
          Ook in <b className="font-medium text-fg-2">Leren</b> af en toe een gegenereerde som tonen (1 op de 8 vragen)
        </label>

        <article key={q.id} className="animate-rise mt-6 rounded-[28px] bg-surface/60 p-7 ring-1 ring-line sm:p-9">
          <div className="mb-3 text-[13px] text-fg-3">{GENERATORS[q.genType].label} · {GENERATORS[q.genType].module}</div>
          <TypeBadges q={q} />
          <QuestionView q={q} order={order} selected={selected} onToggle={(id) => setSelected([id])} mode={outcome ? "feedback" : "answer"}>
            {!outcome && <CalcHint q={q} />}
            {q.calc && <ScratchPanel open={scratch} setOpen={setScratch} />}
          </QuestionView>
          {!outcome ? (
            <div className="mt-6 space-y-4">
              <CbmButtons value={cbm} onChange={setCbm} />
              <div className="flex flex-wrap items-center gap-3">
                <Btn onClick={submit} disabled={!selected.length}>Inleveren</Btn>
                <Btn variant="secondary" onClick={() => fresh()}>Andere opgave</Btn>
                <span className="text-[12px] text-fg-3"><Kbd>1</Kbd>–<Kbd>{order.length}</Kbd> · <Kbd>Z</Kbd>/<Kbd>X</Kbd>/<Kbd>C</Kbd> · <Kbd>Enter</Kbd> · <Kbd>S</Kbd> kladblok</span>
              </div>
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              <ResultBanner q={q} result={outcome.result} order={order} cbm={cbm} points={outcome.points} />
              <Explanation q={q} order={order}><MatrixView q={q} /></Explanation>
              <Btn onClick={() => fresh()} icon="arrowRight">Nieuwe opgave</Btn>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
