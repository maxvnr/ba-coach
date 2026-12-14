import { useEffect, useRef, useState } from "react";
import { applyResult, progressOf, statusOf } from "../lib/store.js";
import { grade } from "../lib/api.js";
import { Btn, Card, Collapse, Eyebrow, Icon, Kbd, Md, SpeechButton } from "../components/ui.jsx";
import { ResultPoints } from "./Study.jsx";

function shuffle(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}

export default function MockExam({ items, state, setState }) {
  const [n, setN] = useState(6);
  const [exam, setExam] = useState(null); // {ids, answers, idx, startedAt}
  const [phase, setPhase] = useState("setup"); // setup | writing | grading | done
  const [results, setResults] = useState([]);
  const [progress, setProgress] = useState(0);
  const [tick, setTick] = useState(Date.now());
  const taRef = useRef(null);

  useEffect(() => {
    if (phase !== "writing") return;
    const t = setInterval(() => setTick(Date.now()), 1000);
    return () => clearInterval(t);
  }, [phase]);
  useEffect(() => { taRef.current?.focus(); }, [exam?.idx]);

  const start = () => {
    const ids = shuffle(items.exam.map((i) => i.id)).slice(0, n);
    setExam({ ids, answers: ids.map(() => ""), idx: 0, startedAt: Date.now() });
    setPhase("writing");
  };

  const setAnswer = (v) => setExam((e) => ({ ...e, answers: e.answers.map((a, i) => (i === e.idx ? v : a)) }));

  const finish = async () => {
    setPhase("grading");
    setProgress(0);
    let done = 0;
    const res = await Promise.all(
      exam.ids.map(async (id, i) => {
        const r = await grade(items.byId[id], exam.answers[i]).catch((e) => ({ score: 0, strong_points: [], could_add_red: [], could_add: [], feedback: `Error: ${e.message}`, mnemonic: "", improved_answer: items.byId[id].short_answer || items.byId[id].model_answer }));
        setProgress(++done);
        return { id, answer: exam.answers[i], result: r };
      })
    );
    let s = state;
    for (const r of res) s = applyResult(s, r.id, r.result, { mock: true }).state;
    const avg = Math.round((res.reduce((a, r) => a + r.result.score, 0) / res.length) * 10) / 10;
    s = { ...s, mockHistory: [...s.mockHistory, { ts: Date.now(), n: res.length, avg }] };
    setState(s);
    setResults(res);
    setPhase("done");
  };

  const nextQ = () => {
    if (exam.idx < exam.ids.length - 1) setExam((e) => ({ ...e, idx: e.idx + 1 }));
    else finish();
  };

  useEffect(() => {
    const onKey = (e) => {
      if (phase === "writing" && (e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); nextQ(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (phase === "setup") {
    const ready = items.exam.filter((i) => statusOf(progressOf(state, i.id)) === "ready").length;
    return (
      <div className="h-full overflow-y-auto">
        <div className="animate-rise mx-auto max-w-2xl px-6 pb-24 pt-12">
          <h1 className="text-[34px] font-semibold tracking-tight">Mock exam</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-2">
            Random questions from the 20. No hints and no feedback until the end; then the coach grades everything at once and updates your mastery.
            Exam-ready questions (<span className="tabular">{ready}</span>/20) only come back here.
          </p>
          <div className="mt-8 inline-flex rounded-full bg-surface-2 p-1" role="radiogroup" aria-label="Number of questions">
            {[3, 6, 10, 20].map((k) => (
              <button key={k} role="radio" aria-checked={n === k} onClick={() => setN(k)}
                className={`min-h-9 rounded-full px-4 text-[13px] font-medium transition-colors ${n === k ? "bg-surface-3 text-fg shadow-sm" : "text-fg-2 hover:text-fg"}`}>
                {k} questions
              </button>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-fg-3">About {n * 5} minutes.</p>
          <Btn className="mt-8" onClick={start} icon="play">Start</Btn>
          {state.mockHistory.length > 0 && (
            <section className="mt-14">
              <Eyebrow>Previous attempts</Eyebrow>
              <ul className="divide-y divide-line">
                {state.mockHistory.slice().reverse().map((h) => (
                  <li key={h.ts} className="flex items-center justify-between py-3 text-[15px]">
                    <span className="text-fg-2">{new Date(h.ts).toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" })} · {h.n} questions</span>
                    <span className={`tabular font-semibold ${h.avg >= 8 ? "text-ok" : h.avg >= 5.5 ? "text-warn" : "text-bad"}`}>{h.avg}</span>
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
    const item = items.byId[exam.ids[exam.idx]];
    const secs = Math.floor((tick - exam.startedAt) / 1000);
    return (
      <div className="h-full overflow-y-auto">
        <div key={exam.idx} className="animate-rise mx-auto max-w-2xl px-6 pb-24 pt-10">
          <div className="mb-4 flex items-center justify-between text-[13px] text-fg-3">
            <span>Question <span className="tabular">{exam.idx + 1}</span> of {exam.ids.length}</span>
            <span className="tabular">{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")} <span className="text-fg-3">/ {exam.ids.length * 5}:00</span></span>
          </div>
          <div className="mb-8 h-1 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${((exam.idx + 1) / exam.ids.length) * 100}%` }} />
          </div>
          <h1 className="text-balance text-[34px] font-semibold leading-[1.15] tracking-tight">{item.question}</h1>
          <label htmlFor="mock-answer" className="sr-only">Your answer</label>
          <textarea id="mock-answer" ref={taRef} rows={12} value={exam.answers[exam.idx]} onChange={(e) => setAnswer(e.target.value)}
            className="mt-8 w-full resize-y rounded-2xl bg-surface p-5 text-[17px] leading-[1.6] text-fg ring-1 ring-line outline-none placeholder:text-fg-3 focus:ring-2 focus:ring-accent" placeholder="Your exam answer…" />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Btn variant="secondary" icon="arrowLeft" disabled={exam.idx === 0} onClick={() => setExam((e) => ({ ...e, idx: e.idx - 1 }))}>Previous</Btn>
            <Btn onClick={nextQ}>{exam.idx < exam.ids.length - 1 ? "Next" : "Hand in"}</Btn>
            <SpeechButton onText={(t) => setAnswer((exam.answers[exam.idx] ? exam.answers[exam.idx] + " " : "") + t)} />
            <span className="ml-auto hidden text-[12px] text-fg-3 sm:inline"><Kbd>Ctrl</Kbd> <Kbd>Enter</Kbd></span>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "grading") {
    return (
      <div className="grid h-full place-items-center text-center" role="status">
        <div>
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-surface-3 border-t-accent" aria-hidden="true" />
          <p className="mt-4 text-[15px] text-fg-2">Grading <span className="tabular">{progress}</span> of {exam.ids.length}…</p>
        </div>
      </div>
    );
  }

  const avg = Math.round((results.reduce((a, r) => a + r.result.score, 0) / results.length) * 10) / 10;
  const tone = (x) => (x >= 8 ? "text-ok" : x >= 6 ? "text-warn" : "text-bad");
  return (
    <div className="h-full overflow-y-auto">
      <div className="animate-rise mx-auto max-w-2xl space-y-3 px-6 pb-24 pt-12">
        <div className="pb-8 text-center">
          <Eyebrow>Mock exam grade</Eyebrow>
          <div className={`text-[96px] font-semibold leading-none tracking-tighter tabular ${tone(avg)}`}>{avg}</div>
        </div>
        {results.map((r) => {
          const item = items.byId[r.id];
          return (
            <Collapse key={r.id} title={<span className="flex gap-3"><span className={`tabular w-8 font-semibold ${tone(r.result.score)}`}>{r.result.score}</span><span className="text-fg">{item.question}</span></span>}>
              <div className="space-y-6 text-[15px]">
                <Md text={r.result.feedback} />
                <ResultPoints res={r.result} />
                {r.result.mnemonic && <p className="flex gap-2 text-fg-2"><Icon name="bulb" size={16} className="mt-0.5 text-warn" />{r.result.mnemonic}</p>}
                <Card tone="green" className="!p-5"><Eyebrow className="text-ok">Your answer as a 10</Eyebrow><Md text={r.result.improved_answer} /></Card>
              </div>
            </Collapse>
          );
        })}
        <div className="pt-6"><Btn onClick={() => setPhase("setup")}>New mock exam</Btn></div>
      </div>
    </div>
  );
}
