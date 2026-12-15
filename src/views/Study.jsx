import { useCallback, useEffect, useRef, useState } from "react";
import { applyResult, BY_ID, FILTERS, grade, isMulti, MODULE_NAMES, pickNext, progressOf, stats, statusOf, STATUS_CHIP, STATUS_LABEL } from "../lib/store.js";
import QuestionView, { Explanation } from "../components/QuestionView.jsx";
import { Btn, Icon, Kbd } from "../components/ui.jsx";

const REASON_TONE = {
  relearn: "bg-accent/14 text-accent",
  weak: "bg-bad/12 text-red-term",
  maintenance: "bg-ok/12 text-ok",
  new: "bg-surface-2 text-fg-2",
  early: "bg-warn/12 text-warn",
  forced: "bg-surface-2 text-fg-2",
};

const fmtWhen = (ts) => ts && new Date(ts).toLocaleString("nl-NL", { weekday: "long", hour: "2-digit", minute: "2-digit" });

export default function Study({ state, setState, forced }) {
  const filter = state.filter || "all";
  const [cur, setCur] = useState(null); // { id, reason, kind }
  const [selected, setSelected] = useState([]);
  const [outcome, setOutcome] = useState(null); // { result, msg }
  const scrollRef = useRef(null);

  /** Show a pick; a newly built interleaved round is stored so it survives reloads. */
  const open = useCallback((pick) => {
    if (pick?.round) setState((s) => ({ ...s, round: pick.round }));
    setCur(pick);
    setSelected([]);
    setOutcome(null);
    scrollRef.current?.scrollTo({ top: 0 });
  }, [setState]);

  useEffect(() => {
    if (forced) open({ id: forced.id, reason: "Door jou gekozen", kind: "forced" });
    else if (!cur) open(pickNext(state, filter, null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forced]);

  const setFilter = (f) => {
    setState((s) => ({ ...s, filter: f }));
    open(pickNext(state, f, null));
  };
  const setMode = (patch) => {
    const s2 = { ...state, ...patch };
    setState((s) => ({ ...s, ...patch }));
    open(pickNext(s2, filter, null));
  };

  const q = cur && BY_ID[cur.id];
  const toggle = (id) => setSelected((s) => (isMulti(q) ? (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]) : [id]));

  const record = (result) => {
    const opts = { kind: cur?.kind, filter };
    const o = applyResult(state, q.id, result, opts);
    setState((s) => applyResult(s, q.id, result, opts).state);
    setOutcome({ result, msg: o.msg });
  };
  const submit = () => {
    if (!q || outcome || !selected.length) return;
    record(grade(q, selected));
  };
  /** "Geen idee": reveal the answer; counts as wrong, so it comes back after 5 other questions. */
  const giveUp = () => {
    if (!q || outcome) return;
    setSelected([]);
    record({ ...grade(q, []), unknown: true });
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
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button onClick={() => setMode({ dueOnly: !state.dueOnly })} aria-pressed={!!state.dueOnly}
            className={`inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 text-[13px] font-medium transition-colors ${state.dueOnly ? "bg-accent-btn text-white" : "bg-surface-2 text-fg-2 hover:bg-surface-3 hover:text-fg"}`}>
            <Icon name="target" size={15} /> Alleen due / zwakke vragen herhalen
            {s.dueNow + s.weak > 0 && <span className={`tabular ${state.dueOnly ? "text-white/75" : "text-fg-3"}`}>{s.dueNow + s.weak}</span>}
          </button>
          {filter === "all" && !state.dueOnly && (
            <button onClick={() => setMode({ interleave: state.interleave === false })} aria-pressed={state.interleave !== false}
              className={`min-h-9 rounded-full px-3.5 text-[13px] font-medium transition-colors ${state.interleave !== false ? "bg-surface-3 text-fg" : "bg-surface-2 text-fg-3 hover:text-fg"}`}>
              Interleaved rondes {state.interleave !== false ? "aan" : "uit"}
            </button>
          )}
          <span className="text-[13px] text-fg-3">
            {s.total} vragen · <span className="text-red-term tabular">{s.weak}</span> zwak · <span className="text-warn tabular">{s.learning}</span> wacht
            {s.dueNow > 0 && <> (<span className="tabular text-accent">{s.dueNow}</span> nu due)</>} · <span className="text-ok tabular">{s.exam_ready}</span> klaar · <span className="tabular">{s.new}</span> nieuw
          </span>
        </div>

        {!q ? (
          <div className="mx-auto mt-20 max-w-md text-center">
            {state.dueOnly ? (
              <>
                <h2 className="text-[22px] font-semibold tracking-tight">Niets due op dit moment</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-fg-2">
                  Er zijn geen zwakke vragen en nog geen relearning-checks klaar.
                  {s.nextDue ? ` De volgende check staat op ${fmtWhen(s.nextDue)}.` : ""} Slaap tussendoor helpt je geheugen het meest.
                </p>
                <Btn className="mt-6" onClick={() => setMode({ dueOnly: false })}>Verder met nieuwe vragen</Btn>
              </>
            ) : (
              <p className="text-fg-2">Geen vragen in deze selectie.</p>
            )}
          </div>
        ) : (
          <article key={`${q.id}-${outcome ? "r" : "q"}`} className="animate-rise mt-8 rounded-[28px] bg-surface/60 p-7 ring-1 ring-line sm:p-9">
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-fg-3">
              <span className={`rounded-full px-2.5 py-0.5 font-medium ${STATUS_CHIP[st]}`}>{STATUS_LABEL[st]}</span>
              <span className={`rounded-full px-2.5 py-0.5 font-medium ${REASON_TONE[cur.kind] ?? REASON_TONE.new}`}>{cur.reason}</span>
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
            {label} <span className={`tabular ${filter === k ? "text-white/75" : "text-fg-3"}`}>{s.exam_ready}/{s.total}</span>
          </button>
        );
      })}
    </div>
  );
}
