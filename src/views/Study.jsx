import { useCallback, useEffect, useRef, useState } from "react";
import { applyResult, markLearned, strongOf, redToAdd, optionalToAdd, modeFor, pickNext, progressOf, statusOf, STATUS_COLOR, STATUS_LABEL } from "../lib/store.js";
import { grade } from "../lib/api.js";
import { Btn, Card, Chip, Collapse, Eyebrow, Icon, Kbd, Md, SpeechButton } from "../components/ui.jsx";
import CoachChat from "../components/CoachChat.jsx";

export default function Study({ items, state, setState, forced }) {
  const [cur, setCur] = useState(null); // {id, mode, reason}
  const [stage, setStage] = useState("learn");
  const [answer, setAnswer] = useState("");
  const [outcome, setOutcome] = useState(null); // {result, msg, before, after}
  const [err, setErr] = useState(null);
  const [trigger, setTrigger] = useState(null);
  const taRef = useRef(null);
  const openedAt = useRef(Date.now());
  const scrollRef = useRef(null);

  const open = useCallback((pick) => {
    setCur(pick);
    openedAt.current = Date.now();
    setStage(pick && pick.mode === "recall" ? "answer" : "learn");
    setAnswer("");
    setOutcome(null);
    setErr(null);
  }, []);

  useEffect(() => {
    if (forced) open({ id: forced.id, mode: modeFor(progressOf(state, forced.id)), reason: "Picked by you" });
    else if (!cur) open(pickNext(state, items, null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forced]);

  useEffect(() => { if (stage === "answer") taRef.current?.focus(); }, [stage, cur]);
  // Every new question or result starts at the top.
  useEffect(() => { if (stage !== "grading") scrollRef.current?.scrollTo({ top: 0 }); }, [stage, cur]);

  const item = cur && items.byId[cur.id];
  const prog = cur ? progressOf(state, cur.id) : null;

  const toAnswer = () => {
    if (cur.mode === "learn") setState((s) => markLearned(s, cur.id));
    setStage("answer");
  };

  const submit = async () => {
    if (stage !== "answer") return;
    if (!answer.trim()) {
      setErr("Type something first, even a few words or \"I don't know\".");
      return;
    }
    setStage("grading");
    setErr(null);
    try {
      const result = await grade(item, answer);
      // Time spent on this question (reading + answering), capped so idle time doesn't skew the pace.
      const opts = { sec: Math.min(900, Math.round((Date.now() - openedAt.current) / 1000)), kind: (prog.history || []).length === 0 ? "new" : "review",
        newLeft: items.exam.filter((i) => i.id !== cur.id && statusOf(progressOf(state, i.id)) === "new").length };
      const o = applyResult(state, cur.id, result, opts);
      setState((s) => applyResult(s, cur.id, result, opts).state);
      setOutcome({ result, msg: o.msg, before: o.before, after: o.after });
      setStage("result");
    } catch (e) {
      setErr(`Grading failed: ${e.message}`);
      setStage("answer");
    }
  };

  const next = () => open(pickNext(state, items, cur?.id));

  useEffect(() => {
    const onKey = (e) => {
      const typing = ["TEXTAREA", "INPUT"].includes(document.activeElement?.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        if (stage === "learn") toAnswer();
        else if (stage === "answer") submit();
        else if (stage === "result") next();
      } else if (!typing && !e.ctrlKey && !e.metaKey && (e.key === "n" || e.key === "N") && stage === "result") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!cur || !item) {
    return (
      <div className="mx-auto grid h-full max-w-md place-items-center px-6 text-center">
        <div className="animate-rise">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-ok/12 text-ok"><Icon name="check" size={28} /></div>
          <h2 className="mt-5 text-[28px] font-semibold tracking-tight">Everything is exam-ready.</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-fg-2">Every question, including the red terms, has two 8+ scores in a row. Take a mock exam to stay sharp.</p>
        </div>
      </div>
    );
  }

  const res = outcome?.result;
  const scoreColor = (x) => (x >= 8 ? "text-ok" : x >= 6 ? "text-warn" : "text-bad");
  const st = statusOf(prog);

  return (
    <div className="flex h-full">
      <div ref={scrollRef} className="min-w-0 flex-1 overflow-y-auto">
        <div key={`${cur.id}-${stage === "result" ? "r" : "q"}`} className="animate-rise mx-auto max-w-2xl px-6 pb-24 pt-10">
          <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-fg-3">
            <span className={`rounded-full px-2.5 py-0.5 font-medium ${STATUS_COLOR[st]}`}>{STATUS_LABEL[st]}{prog.mastery != null && <span className="tabular"> · {prog.mastery}</span>}</span>
            <span>{cur.reason}</span>
            <span aria-hidden="true">·</span>
            <span>{item.label}</span>
            <span aria-hidden="true">·</span>
            <span>{/^(INTRO|II|I):/.test(item.source) ? `Slides ${item.source}` : "Not on the slides"}</span>
          </div>
          <h1 className="text-balance text-[34px] font-semibold leading-[1.15] tracking-tight">{item.question}</h1>
          {item.partly_from_lecture && <p className="mt-3 text-[13px] text-warn">Partly from the lecture, not the slides. Check your notes.</p>}

          {stage === "learn" && (
            <div className="mt-10 space-y-8">
              <section>
                <Eyebrow className={cur.mode === "help" ? "text-bad" : ""}>
                  {cur.mode === "help" ? "One more time, slowly" : "Understand it first"}
                </Eyebrow>
                <Md text={item.explanation} className="text-[17px] leading-[1.7]" />
                {item.example && (
                  <div className="mt-5 flex gap-3 rounded-2xl bg-surface p-4 text-[15px]">
                    <Icon name="sparkles" size={18} className="mt-0.5 text-warn" />
                    <div><span className="font-medium text-fg">Example. </span><Md text={item.example} className="inline text-fg-2 [&_p]:inline" /></div>
                  </div>
                )}
              </section>

              {cur.mode === "help" && prog.last && (
                <section>
                  <Eyebrow>Last time you could still add</Eyebrow>
                  <div className="flex flex-wrap gap-1.5">
                    {redToAdd(prog.last).map((k) => <Chip key={"r" + k} tone="red">{k}</Chip>)}
                    {optionalToAdd(prog.last).map((k) => <Chip key={"o" + k}>{k}</Chip>)}
                  </div>
                  {prog.last.mnemonic && <p className="mt-3 flex gap-2 text-[15px] text-fg-2"><Icon name="bulb" size={18} className="mt-0.5 text-warn" />{prog.last.mnemonic}</p>}
                </section>
              )}

              {item.short_answer && (
                <Card tone="green">
                  <Eyebrow className="text-ok">Short answer to remember</Eyebrow>
                  <Md text={item.short_answer} className="text-[17px] leading-[1.7]" />
                </Card>
              )}

              {item.red.length > 0 && (
                <section>
                  <Eyebrow>Red terms <span className="font-normal normal-case tracking-normal text-fg-3">· official exam material</span></Eyebrow>
                  <div className="flex flex-wrap gap-1.5">{item.red.map((k, i) => <Chip key={i} tone="red">{k}</Chip>)}</div>
                </section>
              )}
              <section>
                <Eyebrow>Useful terms <span className="font-normal normal-case tracking-normal text-fg-3">· handy, not required</span></Eyebrow>
                <div className="flex flex-wrap gap-1.5">{item.keywords.map((k) => <Chip key={k}>{k}</Chip>)}</div>
              </section>
              <Collapse title={item.short_answer ? "Longer background (self-generated)" : "Slide text"} defaultOpen={!item.short_answer}>
                <Md text={item.model_answer} className="text-[15px] text-fg-2" />
              </Collapse>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Btn onClick={toAnswer} icon="arrowRight">Answer from memory</Btn>
                <Btn variant="ghost" onClick={() => setTrigger({ n: Date.now(), text: "Explain this more simply, with a concrete real-world example." })}>Explain more simply</Btn>
                <span className="ml-auto hidden text-[12px] text-fg-3 sm:inline"><Kbd>Ctrl</Kbd> <Kbd>Enter</Kbd></span>
              </div>
            </div>
          )}

          {(stage === "answer" || stage === "grading") && (
            <div className="mt-10">
              <label htmlFor="answer" className="mb-3 block text-[15px] text-fg-2">Write down everything you know, without peeking.</label>
              <textarea id="answer" ref={taRef} value={answer} onChange={(e) => setAnswer(e.target.value)} disabled={stage === "grading"}
                rows={10} placeholder="Type your answer…" aria-invalid={err ? true : undefined} aria-describedby={err ? "answer-error" : undefined}
                className="w-full resize-y rounded-2xl bg-surface p-5 text-[17px] leading-[1.6] text-fg ring-1 ring-line outline-none transition-shadow placeholder:text-fg-3 focus:ring-2 focus:ring-accent disabled:opacity-60" />
              {err && <p id="answer-error" role="alert" className="mt-2 text-[14px] text-bad">{err}</p>}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Btn onClick={submit} disabled={stage === "grading"}>
                  {stage === "grading" ? <><Spinner /> Grading…</> : "Submit"}
                </Btn>
                <SpeechButton onText={(t) => setAnswer((a) => (a ? a + " " : "") + t)} />
                <Btn variant="subtle" className="ml-auto" onClick={() => setStage("learn")}>Show explanation</Btn>
              </div>
              <p className="mt-3 text-[12px] text-fg-3"><Kbd>Ctrl</Kbd> <Kbd>Enter</Kbd> to submit</p>
            </div>
          )}

          {stage === "result" && res && (
            <div className="mt-10 space-y-8" aria-live="polite">
              <div className="flex items-end gap-8">
                <div>
                  <div className={`text-[88px] font-semibold leading-none tracking-tighter tabular ${scoreColor(res.score)}`}>{res.score}</div>
                </div>
                <div className="pb-2 text-[15px] leading-relaxed">
                  <div className="text-fg-3">Mastery <span className="tabular">{outcome.before ?? "–"}</span> → <span className={`tabular font-medium ${scoreColor(outcome.after)}`}>{outcome.after}</span></div>
                  <div className="text-fg">{outcome.msg}</div>
                  {res.source !== "gemini" && <div className="text-[13px] text-warn">Offline grader{res.error ? ` (Gemini error: ${res.error.slice(0, 80)})` : ""}</div>}
                </div>
              </div>

              <Md text={res.feedback} className="text-[17px] leading-[1.7]" />
              <ResultPoints res={res} />
              {res.mnemonic && (
                <div className="flex gap-3 rounded-2xl bg-warn/[0.08] p-4 text-[15px]">
                  <Icon name="bulb" size={18} className="mt-0.5 text-warn" />
                  <div><span className="font-medium">Memory aid. </span><span className="text-fg-2">{res.mnemonic}</span></div>
                </div>
              )}
              <Card tone="green">
                <Eyebrow className="text-ok">Your answer as a 10</Eyebrow>
                <Md text={res.improved_answer} className="text-[17px] leading-[1.7]" />
              </Card>
              <div className="space-y-2">
                <Collapse title="Your answer"><p className="whitespace-pre-wrap text-[15px] text-fg-2">{answer || "(empty)"}</p></Collapse>
                {item.short_answer && <Collapse title="Short reference answer"><Md text={item.short_answer} className="text-[15px] text-fg-2" /></Collapse>}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Btn onClick={next} icon="arrowRight">Next question</Btn>
                <Btn variant="ghost" onClick={() => setTrigger({ n: Date.now(), text: `I could still add: ${[...redToAdd(res), ...optionalToAdd(res)].join(", ") || "nothing"}. Explain those simply with a real-world example.` })}>Explain what I could add</Btn>
                <span className="ml-auto hidden text-[12px] text-fg-3 sm:inline"><Kbd>N</Kbd></span>
              </div>
            </div>
          )}
        </div>
      </div>
      <CoachChat item={item} state={state} setState={setState} trigger={trigger} />
    </div>
  );
}

function Spinner() {
  return <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />;
}

export function ResultPoints({ res }) {
  const strong = strongOf(res), red = redToAdd(res), opt = optionalToAdd(res);
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <section>
        <Eyebrow className="text-ok">Strong points</Eyebrow>
        <ul className="space-y-2 text-[15px] leading-snug">
          {strong.length ? strong.map((k) => (
            <li key={k} className="flex gap-2"><Icon name="check" size={16} className="mt-0.5 text-ok" />{k}</li>
          )) : <li className="text-fg-3">–</li>}
        </ul>
      </section>
      <section>
        <Eyebrow>Could add <span className="font-normal normal-case tracking-normal">· optional / red terms</span></Eyebrow>
        {red.length + opt.length === 0 && <p className="text-[15px] text-fg-3">Nothing important. Nice.</p>}
        <div className="flex flex-wrap gap-1.5">
          {red.map((k) => <Chip key={"r" + k} tone="red"><Icon name="dot" size={10} />{k}</Chip>)}
          {opt.map((k) => <Chip key={"o" + k}>{k}</Chip>)}
        </div>
      </section>
    </div>
  );
}
