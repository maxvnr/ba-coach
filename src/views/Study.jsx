import { useCallback, useEffect, useRef, useState } from "react";
import { applyResult, BY_ID, FILTERS, grade, isMulti, MODULE_NAMES, pickNext, progressOf, stats, statusOf, STATUS_CHIP, STATUS_LABEL } from "../lib/store.js";
import QuestionView, { Explanation } from "../components/QuestionView.jsx";
import { Btn, Icon, Kbd } from "../components/ui.jsx";

export default function Study({ state, setState, forced }) {
  const filter = state.filter || "all";
  const [cur, setCur] = useState(null); // { id, reason }
  const [selected, setSelected] = useState([]);
  const [outcome, setOutcome] = useState(null); // { result, msg }
  const scrollRef = useRef(null);

  const open = useCallback((pick) => {
    setCur(pick);
    setSelected([]);
    setOutcome(null);
    scrollRef.current?.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    if (forced) open({ id: forced.id, reason: "Door jou gekozen" });
    else if (!cur) open(pickNext(state, filter, null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forced]);

  const setFilter = (f) => {
    setState((s) => ({ ...s, filter: f }));
    open(pickNext(state, f, null));
  };

  const q = cur && BY_ID[cur.id];
  const toggle = (id) => setSelected((s) => (isMulti(q) ? (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]) : [id]));

  const submit = () => {
    if (!q || outcome || !selected.length) return;
    const result = grade(q, selected);
    const o = applyResult(state, q.id, result);
    setState((s) => applyResult(s, q.id, result).state);
    setOutcome({ result, msg: o.msg });
  };
  /** "Geen idee": reveal the answer, count it as wrong so it comes back after 2 questions. */
  const giveUp = () => {
    if (!q || outcome) return;
    const result = { ...grade(q, []), unknown: true };
    setSelected([]);
    setState((s) => applyResult(s, q.id, result).state);
    setOutcome({ result, msg: "Geen probleem: lees de uitleg goed. Deze vraag komt na 2 andere vragen terug, dan probeer je het zelf." });
  };
  const next = () => open(pickNext(state, filter, cur?.id));

  useEffect(() => {
    const onKey = (e) => {
      if (["TEXTAREA", "INPUT"].includes(document.activeElement?.tagName) || e.ctrlKey || e.metaKey || e.altKey || !q) return;
      const n = Number(e.key);
      if (!outcome && e.key === "0") { e.preventDefault(); giveUp(); }
      else if (!outcome && n >= 1 && n <= q.options.length) { e.preventDefault(); toggle(q.options[n - 1].id); }
      else if (e.key === "Enter") { e.preventDefault(); outcome ? next() : submit(); }
      else if (outcome && (e.key === "n" || e.key === "N")) { e.preventDefault(); next(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const s = stats(state, filter);
  const prog = q ? progressOf(state, q.id) : null;
  const st = prog ? statusOf(prog) : "new";

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto">
      <div className="mx-auto max-w-3xl px-6 pb-28 pt-8">
        <FilterBar filter={filter} setFilter={setFilter} state={state} />
        <p className="mt-3 text-[13px] text-fg-3">
          In deze selectie: <span className="text-fg-2 tabular">{s.total}</span> vragen · <span className="text-ok tabular">{s.ready}</span> tentamenklaar ·{" "}
          <span className="text-warn tabular">{s.mid}</span> bijna · <span className="text-red-term tabular">{s.weak}</span> zwak · <span className="tabular">{s.new}</span> nieuw
        </p>

        {!q ? (
          <div className="mt-24 text-center text-fg-2">Geen vragen in deze selectie.</div>
        ) : (
          <article key={`${q.id}-${outcome ? "r" : "q"}`} className="animate-rise mt-8 rounded-[28px] bg-surface/60 p-7 ring-1 ring-line sm:p-9">
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-fg-3">
              <span className={`rounded-full px-2.5 py-0.5 font-medium ${STATUS_CHIP[st]}`}>{STATUS_LABEL[st]}</span>
              <span>{cur.reason}</span>
              <span aria-hidden="true">·</span>
              <span>{q.id} · {MODULE_NAMES[q.module]?.split(" · ")[0]} · {q.topic}</span>
            </div>

            <QuestionView q={q} selected={selected} onToggle={toggle} mode={outcome ? "feedback" : "answer"} />

            {!outcome ? (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Btn onClick={submit} disabled={!selected.length}>Inleveren</Btn>
                <Btn variant="secondary" onClick={giveUp}>Geen idee</Btn>
                <span className="text-[13px] text-fg-3">
                  {isMulti(q) ? "Kies alle juiste opties." : "Kies één optie."} <Kbd>1</Kbd>–<Kbd>{q.options.length}</Kbd> kiezen, <Kbd>Enter</Kbd> inleveren, <Kbd>0</Kbd> geen idee
                </span>
              </div>
            ) : (
              <div className="mt-8 space-y-6" aria-live="polite">
                <ResultBanner q={q} result={outcome.result} msg={outcome.msg} />
                <Explanation q={q} />
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Btn onClick={next} icon="arrowRight">Volgende vraag</Btn>
                  <span className="text-[13px] text-fg-3"><Kbd>Enter</Kbd> of <Kbd>N</Kbd></span>
                </div>
              </div>
            )}
          </article>
        )}
      </div>
    </div>
  );
}

export function ResultBanner({ q, result, msg }) {
  const tone = result.unknown ? "bg-accent/10 text-accent ring-accent/30"
    : result.exact ? "bg-ok/12 text-ok ring-ok/30" : result.partial ? "bg-warn/12 text-warn ring-warn/30" : "bg-bad/12 text-red-term ring-bad/30";
  const title = result.unknown ? `Geen idee: het juiste antwoord is ${q.correct.join(" + ")}` : result.exact ? "Goed!" : result.partial ? "Deels goed" : "Helaas, fout";
  const detail = isMulti(q) && !result.exact && !result.unknown
    ? ` ${result.hits} van ${q.correct.length} juiste opties gekozen${result.wrong ? `, ${result.wrong} instinker${result.wrong > 1 ? "s" : ""} aangevinkt` : ""}.`
    : "";
  return (
    <div className={`flex items-start gap-3 rounded-2xl p-4 ring-1 ${tone}`}>
      <Icon name={result.exact ? "check" : "x"} size={22} className="mt-0.5" />
      <div>
        <div className="text-[17px] font-semibold">{title}<span className="font-normal">{detail}</span></div>
        {msg && <div className="mt-0.5 text-[14px] text-fg-2">{msg}</div>}
      </div>
    </div>
  );
}

function FilterBar({ filter, setFilter, state }) {
  return (
    <div role="radiogroup" aria-label="Kies module" className="flex flex-wrap gap-1.5">
      {FILTERS.map(([k, label]) => {
        const s = stats(state, k);
        return (
          <button key={k} role="radio" aria-checked={filter === k} onClick={() => setFilter(k)}
            className={`min-h-9 rounded-full px-3.5 text-[13px] font-medium transition-colors ${filter === k ? "bg-accent-btn text-white" : "bg-surface-2 text-fg-2 hover:bg-surface-3 hover:text-fg"}`}>
            {label} <span className={`tabular ${filter === k ? "text-white/75" : "text-fg-3"}`}>{s.ready}/{s.total}</span>
          </button>
        );
      })}
    </div>
  );
}
