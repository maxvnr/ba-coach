import { useCallback, useEffect, useRef, useState } from "react";
import { applyResult, BY_ID, drillFilters, FILTERS, grade, isMulti, MODULE_NAMES, pickNext, poolFor, progressOf, shuffledOrder, stats } from "../lib/store.js";
import { SPOED_TIERS, spoedTier } from "../lib/schedule.js";
import { cbmPoints } from "../lib/schedule.js";
import { displayCorrect, letterMap } from "../lib/letters.js";
import { contrastFor } from "../lib/contrasts.js";
import QuestionView, { CbmButtons, Explanation } from "../components/QuestionView.jsx";
import { Btn, Icon, Kbd, Md } from "../components/ui.jsx";
import { Visuals } from "../components/Visuals.jsx";
import ScratchPanel from "../components/ScratchPanel.jsx";
import MatrixView from "../components/MatrixView.jsx";
import { generate } from "../lib/generators.js";

const GEN_EVERY = 8; // with "include generated tasks": one in eight questions is generated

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
  const [showHint, setShowHint] = useState(false);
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
    if (state.includeGenerated && !state.dueOnly && filter !== "spoed" && session.current.sinceGen >= GEN_EVERY - 1) {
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

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto">
      <div className="mx-auto max-w-3xl px-6 pb-28 pt-5">
        <StatusLine filter={filter} setFilter={setFilter} setMode={setMode} state={state} s={s} />

        {filter === "spoed" && !state.dueOnly && <SpoedLine state={state} />}

        {flowTip && (
          <div role="status" className="mt-4 flex items-start gap-3 rounded-2xl bg-ok/10 p-4 text-[14px] text-ok ring-1 ring-ok/25">
            <Icon name="sparkles" size={18} className="mt-0.5" />
            <span className="flex-1">{flowTip}</span>
            <button onClick={() => setFlowTip(null)} className="text-[13px] underline">Verder</button>
          </div>
        )}

        {cur?.kind === "early" && !q?.generated && (
          <div role="status" className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-fg-3">
            <span>
              Je hebt alles in deze selectie gezien en er is nu niets aan de beurt. Dit is vroege herhaling: die telt niet mee voor je planning.
              {s.nextDue ? ` De eerstvolgende check staat op ${fmtWhen(s.nextDue)}.` : ""}
            </span>
            {filter !== "all" && <button onClick={() => setFilter("all")} className="text-accent hover:underline">Verder met Alles</button>}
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
          <article key={`${q.id}-${outcome ? "r" : "q"}`} className="animate-rise relative mt-10 rounded-[28px] bg-surface/50 px-7 py-8 ring-1 ring-line sm:px-12 sm:py-11">
            <Shortcuts calc={q.calc} n={order.length} revealed={revealed} />
            <p className="pr-8 text-[12px] tracking-wide text-fg-3" title={cur.reason}>
              {[MODULE_NAMES[q.module]?.split(" · ")[0], q.topic, KIND_LABEL[cur.kind] ?? "Nieuw", q.source === "Wooclap" ? `Wooclap ${q.wooclap_no ?? ""}`.trim() : null, q.calc ? "Rekenvraag" : null].filter(Boolean).join(" · ")}
              {prog?.leech && <span className="text-red-term" title="≥ 3 keer fout of ≥ 2 keer stellig fout"> · Valkuil</span>}
            </p>
            {isMulti(q) && <p className="mt-3 text-[13px] font-semibold text-accent">Meerdere antwoorden mogelijk</p>}

            <QuestionView q={q} order={order} selected={selected} onToggle={toggle} mode={outcome ? "feedback" : "answer"}
              covered={!revealed} onReveal={() => { setRevealed(true); }}>
              <Visuals names={q.visuals} />
              {q.calc && !outcome && (
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-fg-3">
                  {q.hint && <button onClick={() => setShowHint((v) => !v)} aria-expanded={showHint} className="hover:text-fg">{showHint ? "Hint verbergen" : "Formule-hint"}</button>}
                  <button onClick={() => setScratch((v) => !v)} aria-expanded={scratch} className="hover:text-fg">{scratch ? "Kladblok verbergen" : "Kladblok + rekenmachine"} <Kbd>S</Kbd></button>
                </div>
              )}
              {q.calc && !outcome && showHint && q.hint && <Md text={q.hint} className="mt-2 rounded-xl bg-surface-2 p-3 text-[14px] text-fg-2" />}
              {q.calc && scratch && <ScratchPanel open setOpen={setScratch} />}
            </QuestionView>

            {!outcome ? (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Btn onClick={submit} disabled={!selected.length || !revealed}>Inleveren</Btn>
                <Btn variant="subtle" onClick={giveUp}>Geen idee</Btn>
                <div className="ml-auto"><CbmButtons value={cbm} onChange={setCbm} disabled={!revealed} /></div>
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
                <div className="pt-2"><Btn onClick={next} icon="arrowRight">Volgende vraag</Btn></div>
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

const KIND_LABEL = { new: "Nieuw", weak: "Na fout", relearn: "Herhaling", maintenance: "Onderhoud", early: "Vroege herhaling", forced: "Zelf gekozen" };
const LECTURES = [["L01-L02", "L01–L02"], ["L03", "L03"], ["L04", "L04"], ["L05", "L05"], ["L06-L07", "L06–L07 Process Mining"], ["Papers", "Papers"]];

const fmtLeft = (ms) => {
  if (ms <= 0) return "nu";
  const d = Math.floor(ms / 8.64e7), h = Math.floor((ms % 8.64e7) / 3.6e6), m = Math.floor((ms % 3.6e6) / 6e4);
  return d ? `${d}d ${h}u` : `${h}u ${String(m).padStart(2, "0")}m`;
};

/** One thin line: filter button (everything else lives in its popover), progress, time left. */
/** Spoedmodus: how many new questions are left per part, in the order they come. */
function SpoedLine({ state }) {
  const left = SPOED_TIERS.map(() => 0);
  for (const q of poolFor("spoed", state)) if (progressOf(state, q.id).status === "new") left[spoedTier(q)]++;
  const now = left.findIndex((n) => n > 0);
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-fg-3" title="Nieuwe vragen per onderdeel. Fouten komen na 5 vragen terug; slaapchecks pas als alles gezien is.">
      <span className="text-fg-2">Spoed:</span>
      {SPOED_TIERS.map(([name], i) => (
        <span key={name} className={i === now ? "text-accent" : left[i] ? "" : "line-through opacity-60"}>
          {name} {left[i]}{i < SPOED_TIERS.length - 1 ? " ·" : ""}
        </span>
      ))}
      {now === -1 && <span className="text-ok">alles gezien, nu de herhalingen</span>}
    </div>
  );
}

function StatusLine({ filter, setFilter, setMode, state, s }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);
  const all = stats(state, "all");
  const seen = all.total - all.new;
  const review = all.weak + all.dueNow;
  const label = [...FILTERS, ["spoed", "Spoedmodus"], ["leech", "Valkuilen"], ...drillFilters()].find(([k]) => k === filter)?.[1] ?? "Alles";
  const pick = (f) => { setFilter(f); setOpen(false); };
  const item = (k, text, sub) => {
    const n = stats(state, k);
    if (k === "leech" && !n.total) return null;
    return (
      <button key={k} onClick={() => pick(k)} className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] ${filter === k ? "bg-accent/15 text-accent" : "text-fg-2 hover:bg-surface-2 hover:text-fg"}`}>
        <span>{text}{sub && <span className="block text-[11px] text-fg-3">{sub}</span>}</span>
        <span className="tabular text-[12px] text-fg-3" title={`${n.total - n.new} gezien · ${n.exam_ready} tentamenklaar · ${n.weak} zwak`}>{k === "leech" ? n.total : `${n.total - n.new}/${n.total}`}</span>
      </button>
    );
  };
  return (
    <div className="flex items-center gap-4 text-[13px]" ref={ref}>
      <div className="relative">
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="dialog"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-fg-2 ring-1 ring-line hover:text-fg">
          Filter: <span className="text-fg">{state.dueOnly ? "Alleen herhalen" : label}</span>
          <Icon name="chevron" size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <div role="dialog" aria-label="Filter en volgorde" className="animate-rise absolute left-0 top-10 z-30 w-[min(92vw,560px)] rounded-2xl bg-surface p-4 shadow-2xl ring-1 ring-line-strong">
            <div className="grid gap-4 sm:grid-cols-3">
              <section>
                <h3 className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-fg-3">Aanbevolen</h3>
                {item("spoed", "Spoedmodus", "weinig tijd: eerst dekking")}
                {item("all", "Alles", "slim gemixt")}
                <button onClick={() => { setMode({ dueOnly: !state.dueOnly }); setOpen(false); }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] ${state.dueOnly ? "bg-accent/15 text-accent" : "text-fg-2 hover:bg-surface-2 hover:text-fg"}`}>
                  <span>Alleen due / zwak<span className="block text-[11px] text-fg-3">ochtendronde</span></span>
                  <span className="tabular text-[12px] text-fg-3">{review}</span>
                </button>
                {item("leech", "Valkuilen")}
                {item("wooclap", "Wooclap 37")}
                {item("calc", "Alle rekenvragen")}
              </section>
              <section>
                <h3 className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-fg-3">Per college</h3>
                {LECTURES.map(([k, t]) => item(k, t))}
              </section>
              <section>
                <h3 className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-fg-3">Extra drills</h3>
                {drillFilters().map(([k, t]) => item(k, t))}
              </section>
            </div>
            <label className="mt-4 flex items-center gap-2 border-t border-line px-2.5 pt-3 text-[13px] text-fg-3">
              Volgorde
              <select value={state.mode ?? "interleaved"} onChange={(e) => setMode({ mode: e.target.value, block: null })}
                className="rounded-full bg-surface-2 px-3 py-1 text-[13px] text-fg ring-1 ring-line">
                {MODES.map(([k, t]) => <option key={k} value={k} disabled={k === "interleaved" && filter !== "all"}>{t}</option>)}
              </select>
            </label>
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-3" title={`${all.exam_ready} tentamenklaar · ${all.learning} wacht op herhaling · ${all.weak} zwak`}>
        <div className="h-1 min-w-12 flex-1 overflow-hidden rounded-full bg-surface-3"><div className="h-full rounded-full bg-fg-3" style={{ width: `${(seen / all.total) * 100}%` }} /></div>
        <span className="shrink-0 tabular text-fg-3">{seen} / {all.total} gezien{review ? ` · ${review} herhalen` : ""}</span>
      </div>
      <span className="shrink-0 tabular text-fg-3">Nog {fmtLeft(state.examAt - Date.now())}</span>
    </div>
  );
}

/** Keyboard shortcuts behind a small ? in the corner of the card. */
function Shortcuts({ calc, n, revealed }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="absolute right-5 top-5">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Sneltoetsen"
        className="grid h-7 w-7 place-items-center rounded-full text-[13px] font-semibold text-fg-3 ring-1 ring-line hover:text-fg">?</button>
      {open && (
        <div className="absolute right-0 top-9 z-20 w-60 rounded-xl bg-surface-2 p-3 text-[12px] leading-relaxed text-fg-2 shadow-xl ring-1 ring-line-strong">
          <div><Kbd>1</Kbd>–<Kbd>{n}</Kbd> optie kiezen</div>
          <div><Kbd>Z</Kbd> <Kbd>X</Kbd> <Kbd>C</Kbd> gok · redelijk · zeker</div>
          <div><Kbd>Spatie</Kbd> {revealed ? "inleveren" : "opties tonen"}</div>
          <div><Kbd>Enter</Kbd> / <Kbd>N</Kbd> volgende vraag</div>
          <div><Kbd>0</Kbd> geen idee</div>
          {calc && <div><Kbd>S</Kbd> kladblok + rekenmachine</div>}
        </div>
      )}
    </div>
  );
}
