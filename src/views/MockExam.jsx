import { useEffect, useState } from "react";
import { applyResult, BY_ID, grade, isMulti, MODULE_NAMES, MODULES, sampleMock, shuffledOrder } from "../lib/store.js";
import QuestionView, { Explanation, TypeBadges } from "../components/QuestionView.jsx";
import { ResultBanner } from "./Study.jsx";
import { gradeCesuur, gradeThreshold, scoreQuestion } from "../lib/analytics.js";
import { Btn, Collapse, Eyebrow } from "../components/ui.jsx";

const SIZES = [[20, 30], [40, 60], [60, 90]]; // [questions, minutes]

const fmtClock = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;
const RULES = { ans: "Ans-formule (a = 2,0)", aon: "All-or-Nothing" };
/** Leiden grades for a raw proportion: knowledge threshold and cesuur 55%. */
const leiden = (raw) => ({ threshold: gradeThreshold(raw), cesuur: gradeCesuur(raw) });

export default function MockExam({ state, setState, logReview }) {
  const [size, setSize] = useState(1);
  const [exam, setExam] = useState(null); // { ids, answers: {id: [..]}, idx, startedAt, minutes, flagged }
  const [phase, setPhase] = useState("setup"); // setup | writing | done
  const [results, setResults] = useState(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (phase !== "writing") return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const left = exam ? Math.round((exam.startedAt + exam.minutes * 60000 - now) / 1000) : 0;
  useEffect(() => { if (phase === "writing" && left <= 0) finish(); }); // eslint-disable-line react-hooks/exhaustive-deps

  const start = () => {
    const [n, minutes] = SIZES[size];
    const ids = sampleMock(n);
    setExam({ ids, orders: Object.fromEntries(ids.map((id) => [id, shuffledOrder(BY_ID[id])])), answers: {}, idx: 0, startedAt: Date.now(), minutes, flagged: [] });
    setNow(Date.now());
    setPhase("writing");
  };

  const finish = () => {
    const res = exam.ids.map((id) => {
      const sel = exam.answers[id] || [];
      return { id, selected: sel, result: grade(BY_ID[id], sel), scores: { ans: scoreQuestion(BY_ID[id], sel, "ans"), aon: scoreQuestion(BY_ID[id], sel, "aon") } };
    });
    let s = state;
    for (const r of res) if (r.selected.length) {
      s = applyResult(s, r.id, r.result, { mock: true }).state;
      logReview?.({ questionId: r.id, correct: r.result.exact, score: r.result.score, selectedOptions: r.selected, mock: true });
    }
    const raw = (rule) => res.reduce((a, r) => a + r.scores[rule], 0) / res.length;
    const rule = state.mockScoring ?? "ans";
    s = { ...s, mockHistory: [...(s.mockHistory || []), { ts: Date.now(), n: res.length, rule, rawAns: raw("ans"), rawAon: raw("aon"),
      pts: Math.round(raw(rule) * res.length * 10) / 10, grade: leiden(raw(rule)).threshold, gradeAns: leiden(raw("ans")).threshold, gradeAon: leiden(raw("aon")).threshold }] };
    setState(s);
    setResults(res);
    setPhase("done");
  };

  if (phase === "setup") {
    return (
      <div className="h-full overflow-y-auto">
        <div className="animate-rise mx-auto max-w-2xl px-6 pb-24 pt-12">
          <h1 className="text-[34px] font-semibold tracking-tight">Proeftentamen</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-2">
            Een getimed tentamen met gemixte vragen uit alle modules (Process Mining weegt extra mee). Je krijgt pas feedback als je inlevert, net als op het echte online tentamen.
          </p>
          <div className="mt-8 inline-flex rounded-full bg-surface-2 p-1" role="radiogroup" aria-label="Lengte">
            {SIZES.map(([n, m], i) => (
              <button key={n} role="radio" aria-checked={size === i} onClick={() => setSize(i)}
                className={`min-h-9 rounded-full px-4 text-[13px] font-medium transition-colors ${size === i ? "bg-surface-3 text-fg shadow-sm" : "text-fg-2 hover:text-fg"}`}>
                {n} vragen · {m} min
              </button>
            ))}
          </div>
          <div className="mt-6">
            <div className="mb-2 text-[13px] text-fg-2">Scoringsregel voor meerantwoordvragen</div>
            <div className="inline-flex rounded-full bg-surface-2 p-1" role="radiogroup" aria-label="Scoringsregel">
              {Object.entries(RULES).map(([k, label]) => (
                <button key={k} role="radio" aria-checked={(state.mockScoring ?? "ans") === k} onClick={() => setState((x) => ({ ...x, mockScoring: k }))}
                  className={`min-h-9 rounded-full px-4 text-[13px] font-medium ${(state.mockScoring ?? "ans") === k ? "bg-surface-3 text-fg shadow-sm" : "text-fg-2 hover:text-fg"}`}>{label}</button>
              ))}
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-fg-3">
              Ans: score = (goed aangevinkt / aantal goed) · (1 − (fout aangevinkt / aantal fout) · d), met d = ½ + (N−C)/N · ½. Eén extra foute optie bij 2 van 4 goed kost 37,5%.
              All-or-Nothing: alles precies goed of 0. Het cijfer gebruikt de Leidse gokkanscorrectie (kennisdrempel 25%); aan het eind zie je beide regels.
            </p>
          </div>
          <Btn className="mt-8" onClick={start} icon="play">Start proeftentamen</Btn>
          {state.mockHistory?.length > 0 && (
            <section className="mt-14">
              <Eyebrow>Eerdere pogingen</Eyebrow>
              <ul className="divide-y divide-line">
                {state.mockHistory.slice().reverse().map((h) => (
                  <li key={h.ts} className="flex items-center justify-between py-3 text-[15px]">
                    <span className="text-fg-2">{new Date(h.ts).toLocaleString("nl-NL", { weekday: "short", hour: "2-digit", minute: "2-digit" })} · {h.n} vragen · {h.pts} punten{h.gradeAon != null && <> · Ans {h.gradeAns} / AoN {h.gradeAon}</>}</span>
                    <span className={`tabular font-semibold ${h.grade >= 8 ? "text-ok" : h.grade >= 5.5 ? "text-warn" : "text-bad"}`}>{h.grade}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    );
  }

  if (phase === "writing") {
    const id = exam.ids[exam.idx];
    const q = BY_ID[id];
    const sel = exam.answers[id] || [];
    const setSel = (fn) => setExam((e) => ({ ...e, answers: { ...e.answers, [id]: fn(e.answers[id] || []) } }));
    const toggle = (o) => setSel((s) => (isMulti(q) ? (s.includes(o) ? s.filter((x) => x !== o) : [...s, o]) : [o]));
    const go = (i) => setExam((e) => ({ ...e, idx: Math.max(0, Math.min(e.ids.length - 1, i)) }));
    const answered = exam.ids.filter((x) => exam.answers[x]?.length).length;
    const flagged = exam.flagged.includes(id);
    return (
      <div className="h-full overflow-y-auto">
        <div className="mx-auto max-w-3xl px-6 pb-24 pt-8">
          <div className="mb-3 flex items-center justify-between text-[13px] text-fg-3">
            <span>Vraag <span className="tabular text-fg">{exam.idx + 1}</span> van {exam.ids.length} · {answered} beantwoord</span>
            <span className={`tabular text-[15px] font-semibold ${left < 300 ? "text-bad" : "text-fg"}`} aria-live="off">{fmtClock(left)}</span>
          </div>
          <nav aria-label="Vragen" className="mb-6 flex flex-wrap gap-1">
            {exam.ids.map((x, i) => (
              <button key={x} onClick={() => go(i)} aria-label={`Vraag ${i + 1}${exam.answers[x]?.length ? ", beantwoord" : ""}`}
                className={`h-7 w-7 rounded-md text-[11px] tabular transition-colors ${i === exam.idx ? "bg-accent-btn text-white" : exam.flagged.includes(x) ? "bg-warn/25 text-warn" : exam.answers[x]?.length ? "bg-surface-3 text-fg" : "bg-surface-2 text-fg-3 hover:bg-surface-3"}`}>
                {i + 1}
              </button>
            ))}
          </nav>
          <article key={id} className="animate-rise rounded-[28px] bg-surface/60 p-7 ring-1 ring-line sm:p-9">
            <TypeBadges q={q} />
            <QuestionView q={q} order={exam.orders[id]} selected={sel} onToggle={toggle} mode="answer" showKeys={false} />
          </article>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Btn variant="secondary" icon="arrowLeft" disabled={exam.idx === 0} onClick={() => go(exam.idx - 1)}>Vorige</Btn>
            {exam.idx < exam.ids.length - 1 ? <Btn onClick={() => go(exam.idx + 1)} icon="arrowRight">Volgende</Btn> : null}
            <Btn variant="subtle" onClick={() => setExam((e) => ({ ...e, flagged: flagged ? e.flagged.filter((x) => x !== id) : [...e.flagged, id] }))}>
              {flagged ? "Markering weghalen" : "Markeer om terug te komen"}
            </Btn>
            <Btn variant="ghost" className="ml-auto" onClick={() => (answered === exam.ids.length || confirm(`${exam.ids.length - answered} vragen zijn nog niet beantwoord. Toch inleveren?`)) && finish()}>
              Inleveren
            </Btn>
          </div>
        </div>
      </div>
    );
  }

  // done
  const rule = state.mockScoring ?? "ans";
  const rawOf = (k) => results.reduce((a, r) => a + r.scores[k], 0) / results.length;
  const pts = rawOf(rule) * results.length;
  const L = { ans: leiden(rawOf("ans")), aon: leiden(rawOf("aon")) };
  const g = L[rule].threshold;
  const tone = (x) => (x >= 8 ? "text-ok" : x >= 5.5 ? "text-warn" : "text-bad");
  const perModule = MODULES.map((m) => {
    const rs = results.filter((r) => BY_ID[r.id].module === m);
    return { m, n: rs.length, pts: rs.reduce((a, r) => a + r.scores[rule], 0) };
  }).filter((x) => x.n);
  return (
    <div className="h-full overflow-y-auto">
      <div className="animate-rise mx-auto max-w-3xl space-y-3 px-6 pb-24 pt-12">
        <div className="pb-6 text-center">
          <Eyebrow>Cijfer proeftentamen</Eyebrow>
          <div className={`text-[96px] font-semibold leading-none tracking-tighter tabular ${tone(g)}`}>{g}</div>
          <p className="mt-2 text-[15px] text-fg-2"><span className="tabular">{Math.round(pts * 10) / 10}</span> van {results.length} punten ({RULES[rule]}, kennisdrempel)</p>
        </div>
        <section className="grid gap-3 rounded-[var(--radius-card)] bg-surface p-5 text-center ring-1 ring-line sm:grid-cols-2">
          {Object.entries(RULES).map(([k, label]) => (
            <div key={k} className={k === rule ? "" : "opacity-80"}>
              <div className="text-[13px] text-fg-3">{label} · {Math.round(rawOf(k) * 1000) / 10}% ruw</div>
              <div className="mt-1 flex items-baseline justify-center gap-4">
                <span><span className={`text-[32px] font-semibold tabular ${tone(L[k].threshold)}`}>{L[k].threshold.toFixed(1)}</span> <span className="text-[12px] text-fg-3">kennisdrempel</span></span>
                <span><span className={`text-[24px] font-semibold tabular ${tone(L[k].cesuur)}`}>{L[k].cesuur.toFixed(1)}</span> <span className="text-[12px] text-fg-3">cesuur 55%</span></span>
              </div>
            </div>
          ))}
        </section>
        <section className="rounded-[var(--radius-card)] bg-surface p-5 ring-1 ring-line">
          <Eyebrow>Per module</Eyebrow>
          <ul className="space-y-2.5">
            {perModule.map(({ m, n, pts: p }) => (
              <li key={m} className="text-[14px]">
                <div className="flex justify-between"><span className="text-fg-2">{MODULE_NAMES[m]}</span><span className="tabular">{Math.round(p * 10) / 10} / {n}</span></div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-3"><div className={`h-full rounded-full ${p / n >= 0.8 ? "bg-ok" : p / n >= 0.55 ? "bg-warn" : "bg-bad"}`} style={{ width: `${(p / n) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
        </section>
        <Eyebrow className="pt-6">Alle vragen nakijken</Eyebrow>
        {results.map((r, i) => {
          const q = BY_ID[r.id];
          const mark = r.result.exact ? "text-ok" : r.result.partial ? "text-warn" : "text-bad";
          return (
            <Collapse key={r.id} title={<span className="flex gap-3"><span className={`w-10 shrink-0 font-semibold tabular ${mark}`}>{i + 1}.</span><span className="line-clamp-2 text-fg">{q.question.split("\n")[0]}</span></span>}>
              <div className="space-y-6 pt-2">
                <QuestionView q={q} order={exam.orders[r.id]} selected={r.selected} onToggle={() => {}} mode="feedback" />
                <ResultBanner q={q} result={r.result} order={exam.orders[r.id]} msg={r.selected.length ? null : "Niet beantwoord."} />
                <Explanation q={q} order={exam.orders[r.id]} />
              </div>
            </Collapse>
          );
        })}
        <div className="pt-6"><Btn onClick={() => setPhase("setup")}>Nieuw proeftentamen</Btn></div>
      </div>
    </div>
  );
}
