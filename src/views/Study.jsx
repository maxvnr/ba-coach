import { useCallback, useEffect, useRef, useState } from "react";
import { applyResult, BY_ID, drillFilters, FILTERS, grade, isMulti, MODULE_NAMES, pickNext, progressOf, shuffledOrder, stats, STATUS_CHIP, STATUS_LABEL } from "../lib/store.js";
import { cbmPoints } from "../lib/schedule.js";
import { displayCorrect, letterMap } from "../lib/letters.js";
import { contrastFor } from "../lib/contrasts.js";
import QuestionView, { CalcHint, CbmButtons, Explanation, TypeBadges } from "../components/QuestionView.jsx";
import { Btn, Icon, Kbd, Md } from "../components/ui.jsx";
import { Visuals } from "../components/Visuals.jsx";
import ScratchPanel from "../components/ScratchPanel.jsx";
import MatrixView from "../components/MatrixView.jsx";
import { generate } from "../lib/generators.js";

const GEN_EVERY = 8; // with "include generated tasks": one in eight questions is generated

const REASON_TONE = {
  relearn: "bg-accent/14 text-accent",
  weak: "bg-bad/12 text-red-term",
  maintenance: "bg-ok/12 text-ok",
  new: "bg-surface-2 text-fg-2",
  early: "bg-warn/12 text-warn",
  forced: "bg-surface-2 text-fg-2",
};
const MODES = [["interleaved", "Interleaved rondes (25–30)"], ["microblock", "Micro-blokken (5–8)"], ["ordered", "Op volgorde"]];
const FLOW_EVERY = 25; // answers
const FLOW_MINUTES = 28;

const fmtWhen = (ts) => ts && new Date(ts).toLocaleString("nl-NL", { weekday: "long", hour: "2-digit", minute: "2-digit" });

export default function Study({ state, setState, forced, logReview, revlog = [] }) {
  const filter = state.filter || "all";
  const [cur, setCur] = useState(null); // { id, reason, kind }
  const [order, setOrder] = useState([]);
  const [selected, setSelected] = useState([]);
  const [cbm, setCbm] = useState(2);
  const [revealed, setRevealed] = useState(true);
  const [outcome, setOutcome] = useState(null); // { result, msg, flags, cbm, points, order }
  const [flowTip, setFlowTip] = useState(null);
  const [scratch, setScratch] = useState(false);
  const shownAt = useRef(Date.now());
  const session = useRef({ answers: 0, lastTipAt: Date.now(), lastTipCount: 0, sinceGen: 0 });
  const scrollRef = useRef(null);

  /** Show a pick: shuffle the options for this attempt and decide whether options start hidden. */
  const open = useCallback((pick) => {
    if (pick?.round || pick?.block) setState((s) => ({ ...s, ...(pick.round ? { round: pick.round } : {}), ...(pick.block ? { block: pick.block } : {}) }));
    const q = pick && (pick.q ?? BY_ID[pick.id]);
    setCur(pick);
    setOrder(q ? shuffledOrder(q) : []);
    setSelected([]);
    setCbm(2);
    setOutcome(null);
    const st = q && !q.generated ? progressOf(state, q.id).status : "new";
    setRevealed(!(state.coverMode !== "off" && (st === "learning" || st === "exam_ready")));
    shownAt.current = Date.now();
    scrollRef.current?.scrollTo({ top: 0 });
  }, [setState, state]);

  useEffect(() => {
    if (forced) open({ id: forced.id, reason: "Door jou gekozen", kind: "forced" });
    else if (!cur) open(pickNext(state, filter, null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forced]);

  const setFilter = (f) => {
    const s2 = { ...state, filter: f };
    setState((s) => ({ ...s, filter: f }));
    open(pickNext(s2, f, null));
  };
  const setMode = (patch) => {
    const s2 = { ...state, ...patch };
    setState((s) => ({ ...s, ...patch }));
    open(pickNext(s2, filter, null));
  };

  const q = cur && (cur.q ?? BY_ID[cur.id]);
  const toggle = (id) => setSelected((s) => (isMulti(q) ? (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]) : [id]));

  const record = (result) => {
    const rt = Math.round((Date.now() - shownAt.current) / 100) / 10;
    const points = result.unknown ? null : cbmPoints(cbm, result.exact);
    if (q.generated) {
      logReview?.({ questionId: `gen:${q.genType}`, generated: true, correct: result.exact, score: result.score, cbm, responseTimeSec: rt, selectedOptions: selected, mock: false });
      setOutcome({ result, msg: "Gegenereerde oefensom: telt mee in je antwoordlogboek, niet in je planning.", flags: {}, cbm, points, order });
      session.current.sinceGen = 0;
      return;
    }
    const opts = { kind: cur?.kind, filter, cbm, rt };
    const o = applyResult(state, q.id, result, opts);
    setState((s) => applyResult(s, q.id, result, opts).state);
    logReview?.({ questionId: q.id, correct: result.exact, score: result.score, cbm, responseTimeSec: rt, selectedOptions: selected,
      unknown: !!result.unknown, mock: false, kind: cur?.kind ?? null });
    session.current.sinceGen++;
    setOutcome({ result, msg: o.msg, flags: o.flags, cbm, points, order });
    const sess = session.current;
    sess.answers++;
    if (sess.answers - sess.lastTipCount >= FLOW_EVERY || Date.now() - sess.lastTipAt >= FLOW_MINUTES * 60000) {
      setFlowTip(`${sess.answers} vragen gedaan in deze sessie: neem 5 tot 8 minuten schermvrije rust (water, even lopen, geen telefoon). Dat helpt je geheugen consolideren.`);
      sess.lastTipCount = sess.answers;
      sess.lastTipAt = Date.now();
    }
  };
  const submit = () => {
    if (!q || outcome || !selected.length || !revealed) return;
    record(grade(q, selected));
  };
  /** "Geen idee": reveal the answer; counts as wrong, so it comes back after 5 other questions. */
  const giveUp = () => {
    if (!q || outcome) return;
    setSelected([]);
    record({ ...grade(q, []), unknown: true });
  };
  const next = () => {
    if (state.includeGenerated && !state.dueOnly && session.current.sinceGen >= GEN_EVERY - 1) {
      const gq = generate("mix");
      return open({ id: gq.id, q: gq, reason: "Gegenereerde oefensom", kind: "early" });
    }
    open(pickNext(state, filter, cur?.id));
  };

  useEffect(() => {
    const onKey = (e) => {
      if (["TEXTAREA", "INPUT", "SELECT"].includes(document.activeElement?.tagName) || e.ctrlKey || e.metaKey || e.altKey || !q) return;
      const k = e.key.toLowerCase();
      const n = Number(e.key);
      if (k === "s" && q.calc) { e.preventDefault(); setScratch((v) => !v); return; }
      if (k === " " || e.code === "Space") {
        e.preventDefault();
        if (!revealed) setRevealed(true);
        else if (!outcome) submit();
        return;
      }
      if (outcome) {
        if (k === "enter" || k === "n") { e.preventDefault(); next(); }
        return;
      }
      if (k === "0") { e.preventDefault(); giveUp(); }
      else if (k === "z") { e.preventDefault(); setCbm(1); }
      else if (k === "x") { e.preventDefault(); setCbm(2); }
      else if (k === "c") { e.preventDefault(); setCbm(3); }
      else if (revealed && n >= 1 && n <= order.length) { e.preventDefault(); toggle(order[n - 1]); }
      else if (k === "enter") { e.preventDefault(); submit(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const s = stats(state, filter);
  const prog = q && !q.generated ? progressOf(state, q.id) : null;
  const st = prog?.status ?? "new";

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
          {!state.dueOnly && (
            <label className="inline-flex items-center gap-2 text-[13px] text-fg-3">
              Volgorde
              <select value={state.mode ?? "interleaved"} onChange={(e) => setMode({ mode: e.target.value, block: null })}
                className="rounded-full bg-surface-2 px-3 py-1.5 text-[13px] text-fg ring-1 ring-line">
                {MODES.map(([k, label]) => <option key={k} value={k} disabled={k === "interleaved" && filter !== "all"}>{label}</option>)}
              </select>
            </label>
          )}
          <span className="text-[13px] text-fg-3">
            {s.total} vragen · <span className="text-red-term tabular">{s.weak}</span> zwak · <span className="text-warn tabular">{s.learning}</span> wacht
            {s.dueNow > 0 && <> (<span className="tabular text-accent">{s.dueNow}</span> nu due)</>} · <span className="text-ok tabular">{s.exam_ready}</span> klaar · <span className="tabular">{s.new}</span> nieuw
          </span>
        </div>

        {flowTip && (
          <div role="status" className="mt-4 flex items-start gap-3 rounded-2xl bg-ok/10 p-4 text-[14px] text-ok ring-1 ring-ok/25">
            <Icon name="sparkles" size={18} className="mt-0.5" />
            <span className="flex-1">{flowTip}</span>
            <button onClick={() => setFlowTip(null)} className="text-[13px] underline">Verder</button>
          </div>
        )}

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
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-fg-3">
              <span className={`rounded-full px-2.5 py-0.5 font-medium ${STATUS_CHIP[st]}`}>{STATUS_LABEL[st]}</span>
              <span className={`rounded-full px-2.5 py-0.5 font-medium ${REASON_TONE[cur.kind] ?? REASON_TONE.new}`}>{cur.reason}</span>
              <span aria-hidden="true">·</span>
              <span>{MODULE_NAMES[q.module]?.split(" · ")[0]} · {q.topic}</span>
            </div>
            <TypeBadges q={q} leech={prog?.leech} />

            <QuestionView q={q} order={order} selected={selected} onToggle={toggle} mode={outcome ? "feedback" : "answer"}
              covered={!revealed} onReveal={() => { setRevealed(true); }}>
              <Visuals names={q.visuals} />
              {q.calc && !outcome && <CalcHint q={q} />}
              {q.calc && <ScratchPanel open={scratch} setOpen={setScratch} />}
            </QuestionView>

            {!outcome ? (
              <div className="mt-6 space-y-4">
                <CbmButtons value={cbm} onChange={setCbm} disabled={!revealed} />
                <div className="flex flex-wrap items-center gap-3">
                  <Btn onClick={submit} disabled={!selected.length || !revealed}>Inleveren</Btn>
                  <Btn variant="secondary" onClick={giveUp}>Geen idee</Btn>
                  <span className="text-[12px] text-fg-3">
                    <Kbd>1</Kbd>–<Kbd>{order.length}</Kbd> kiezen · <Kbd>Z</Kbd>/<Kbd>X</Kbd>/<Kbd>C</Kbd> zekerheid · <Kbd>Spatie</Kbd> {revealed ? "inleveren" : "opties tonen"} · <Kbd>0</Kbd> geen idee{q.calc && <> · <Kbd>S</Kbd> kladblok</>}
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-8 space-y-6" aria-live="polite">
                <ResultBanner q={q} result={outcome.result} msg={outcome.msg} order={outcome.order} cbm={outcome.cbm} points={outcome.points} />
                {outcome.flags?.hce && (
                  <div role="alert" className="rounded-2xl border-2 border-bad bg-bad/15 p-4 text-[15px] text-red-term">
                    <div className="font-semibold">Let op: stellige misconceptie</div>
                    <div className="mt-1 text-fg">Je koos “Zeker”, maar het antwoord was fout. Juist zulke fouten keren vaak terug. Lees de uitleg extra goed: de vraag komt over 5 vragen én na je nachtrust opnieuw.</div>
                  </div>
                )}
                <Explanation q={q} order={outcome.order}>
                  {prog?.leech && <LeechContrast q={q} revlog={revlog} />}
                  <MatrixView q={q} />
                </Explanation>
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

/** Leech: the cluster contrast rule, plus the correct answer next to the trap you pick most often. */
function LeechContrast({ q, revlog }) {
  const counts = {};
  for (const e of revlog) if (e.questionId === q.id && Array.isArray(e.selectedOptions)) for (const id of e.selectedOptions) if (!q.correct.includes(id)) counts[id] = (counts[id] ?? 0) + 1;
  const trapId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
  const trap = q.options.find((o) => o.id === trapId);
  const right = q.options.filter((o) => q.correct.includes(o.id));
  return (
    <section className="rounded-[var(--radius-card)] bg-bad/[0.07] p-5 ring-1 ring-bad/25">
      <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-red-term">Valkuil · contrast</div>
      {contrastFor(q) && <Md text={contrastFor(q)} className="mb-3 text-[15px] leading-relaxed" />}
      <div className="grid gap-3 text-[14px] sm:grid-cols-2">
        <div className="rounded-xl bg-ok/10 p-3 ring-1 ring-ok/25">
          <div className="mb-1 font-semibold text-ok">Juist</div>
          {right.map((o) => <p key={o.id} className="text-fg">{o.text}</p>)}
        </div>
        <div className="rounded-xl bg-bad/10 p-3 ring-1 ring-bad/25">
          <div className="mb-1 font-semibold text-red-term">{trap ? `Jouw vaakste instinker (${counts[trapId]}×)` : "Instinker"}</div>
          {trap ? <><p className="text-fg">{trap.text}</p><p className="mt-1 text-fg-2">{q.option_feedback?.[trap.id]?.replace(/^Fout:\s*/, "")}</p></>
            : <p className="text-fg-2">Nog geen foute keuze vastgelegd; lees de feedback per optie hierboven.</p>}
        </div>
      </div>
    </section>
  );
}

export function ResultBanner({ q, result, msg, order, cbm, points }) {
  const map = letterMap(order ?? q.options.map((o) => o.id));
  const tone = result.unknown ? "bg-accent/10 text-accent ring-accent/30"
    : result.exact ? "bg-ok/12 text-ok ring-ok/30" : result.partial ? "bg-warn/12 text-warn ring-warn/30" : "bg-bad/12 text-red-term ring-bad/30";
  const title = result.unknown ? `Geen idee: het juiste antwoord is ${displayCorrect(q, map)}` : result.exact ? "Goed!" : result.partial ? "Deels goed" : "Helaas, fout";
  const detail = isMulti(q) && !result.exact && !result.unknown
    ? ` ${result.hits} van ${q.correct.length} juiste opties gekozen${result.wrong ? `, ${result.wrong} instinker${result.wrong > 1 ? "s" : ""} aangevinkt` : ""}.`
    : "";
  return (
    <div className={`flex items-start gap-3 rounded-2xl p-4 ring-1 ${tone}`}>
      <Icon name={result.exact ? "check" : "x"} size={22} className="mt-0.5" />
      <div className="flex-1">
        <div className="text-[17px] font-semibold">{title}<span className="font-normal">{detail}</span></div>
        {msg && <div className="mt-0.5 text-[14px] text-fg-2">{msg}</div>}
      </div>
      {points != null && cbm && (
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[13px] font-semibold tabular ${points > 0 ? "bg-ok/15 text-ok" : points < 0 ? "bg-bad/15 text-red-term" : "bg-surface-2 text-fg-2"}`}
          title="Certainty-Based Marking">CBM {points > 0 ? "+" : ""}{points}</span>
      )}
    </div>
  );
}

function FilterBar({ filter, setFilter, state }) {
  const chip = (k, label, extra = "") => {
    const s = stats(state, k);
    if (k === "leech" && !s.total) return null;
    return (
      <button key={k} role="radio" aria-checked={filter === k} onClick={() => setFilter(k)}
        className={`min-h-9 rounded-full px-3.5 text-[13px] font-medium transition-colors ${filter === k ? "bg-accent-btn text-white" : `bg-surface-2 text-fg-2 hover:bg-surface-3 hover:text-fg ${extra}`}`}>
        {label} <span className={`tabular ${filter === k ? "text-white/75" : "text-fg-3"}`}>{k === "leech" ? s.total : `${s.exam_ready}/${s.total}`}</span>
      </button>
    );
  };
  return (
    <div className="space-y-2">
      <div role="radiogroup" aria-label="Kies module" className="flex flex-wrap gap-1.5">
        {FILTERS.map(([k, label]) => chip(k, label))}
        {chip("leech", "Valkuilen (leech)", "ring-1 ring-bad/40")}
      </div>
      <div role="radiogroup" aria-label="Discriminatie-drills" className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3">Drills</span>
        {drillFilters().map(([k, label]) => chip(k, label))}
      </div>
    </div>
  );
}
