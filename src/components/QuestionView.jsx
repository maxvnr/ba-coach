import DOMPurify from "dompurify";
import { useState } from "react";
import { isMulti } from "../lib/store.js";
import { Collapse, Icon, Md } from "./ui.jsx";

const TYPE_LABEL = { single: "1 antwoord", multi: "Meerdere antwoorden mogelijk", calc: "Rekenvraag" };

export function Figure({ svg }) {
  if (!svg) return null;
  const html = DOMPurify.sanitize(svg, { USE_PROFILES: { svg: true, svgFilters: true, html: true } });
  return <div className="my-6 overflow-x-auto rounded-2xl bg-surface p-4 ring-1 ring-line" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function TypeBadges({ q }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {isMulti(q) ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-[13px] font-semibold text-accent">
          <Icon name="check" size={14} /> Meerdere antwoorden mogelijk
        </span>
      ) : (
        <span className="rounded-full bg-surface-2 px-3 py-1 text-[13px] text-fg-2">{TYPE_LABEL[q.type === "calc" ? "single" : q.type]}</span>
      )}
      {q.calc && <span className="rounded-full bg-warn/12 px-3 py-1 text-[13px] font-medium text-warn">Rekenvraag</span>}
      {q.source === "Wooclap" && <span className="rounded-full bg-ok/12 px-3 py-1 text-[13px] text-ok">Officiële Wooclap-vraag</span>}
    </div>
  );
}

/**
 * One question with its options.
 * mode: "answer" (choose), "feedback" (after submit: colours + explanations), "locked" (mock: choose, no feedback).
 */
export default function QuestionView({ q, selected, onToggle, mode, showScratch = true, showKeys = true }) {
  const multi = isMulti(q);
  const done = mode === "feedback";
  return (
    <div>
      <TypeBadges q={q} />
      <Md text={q.question} className="mt-5 text-[21px] font-medium leading-[1.45] tracking-tight [&_p]:my-3 [&_table]:text-[16px] [&_table]:font-normal" />
      <Figure svg={q.figure} />

      {q.calc && !done && showScratch && <CalcTools q={q} />}

      <fieldset className="mt-6">
        <legend className="sr-only">{multi ? "Kies alle juiste antwoorden" : "Kies één antwoord"}</legend>
        <div className="space-y-2.5">
          {q.options.map((o, i) => (
            <Option key={o.id} q={q} o={o} index={i} multi={multi} checked={selected.includes(o.id)} done={done} showKey={showKeys && !done}
              onToggle={() => mode !== "feedback" && onToggle(o.id)} />
          ))}
        </div>
      </fieldset>
    </div>
  );
}

function Option({ q, o, index, multi, checked, done, showKey, onToggle }) {
  const isCorrect = q.correct.includes(o.id);
  let tone = checked ? "bg-accent/12 ring-2 ring-accent" : "bg-surface ring-1 ring-line hover:bg-surface-2";
  let tag = null;
  if (done) {
    if (checked && isCorrect) { tone = "bg-ok/12 ring-2 ring-ok"; tag = ["Goed gekozen", "text-ok", "check"]; }
    else if (checked && !isCorrect) { tone = "bg-bad/12 ring-2 ring-bad"; tag = ["Jouw keuze: instinker", "text-red-term", "x"]; }
    else if (!checked && isCorrect) { tone = "bg-warn/10 ring-2 ring-warn"; tag = [multi ? "Gemist: deze hoorde er ook bij" : "Dit was het juiste antwoord", "text-warn", "arrowRight"]; }
    else tone = "bg-surface ring-1 ring-line opacity-80";
  }
  const fb = q.option_feedback?.[o.id];
  const highlight = done && (checked || isCorrect);
  return (
    <div className={`rounded-2xl transition-colors ${tone}`}>
      <button type="button" role={multi ? "checkbox" : "radio"} aria-checked={checked} disabled={done} onClick={onToggle}
        className="flex w-full items-start gap-3.5 rounded-2xl px-4 py-3.5 text-left disabled:cursor-default">
        <span aria-hidden="true"
          className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center text-[12px] font-semibold ${multi ? "rounded-md" : "rounded-full"} ${checked ? "bg-accent-btn text-white" : "bg-surface-3 text-fg-2"}`}>
          {checked && multi ? <Icon name="check" size={14} /> : o.id}
        </span>
        <span className="flex-1 text-[16px] leading-relaxed text-fg">
          <span className="sr-only">{o.id}. </span>{o.text}
          {showKey && <kbd className="ml-2 hidden rounded border border-line-strong px-1 text-[11px] text-fg-3 sm:inline">{index + 1}</kbd>}
        </span>
      </button>
      {done && fb && (
        <div className={`px-4 pb-3.5 pl-[54px] text-[14px] leading-relaxed ${highlight ? "text-fg" : "text-fg-3"}`}>
          {tag && <span className={`mr-1.5 inline-flex items-center gap-1 font-semibold ${tag[1]}`}><Icon name={tag[2]} size={13} />{tag[0]} ·</span>}
          {fb.replace(/^(Goed|Fout):\s*(.)/, (_, _g, c) => c.toUpperCase())}
        </div>
      )}
    </div>
  );
}

function CalcTools({ q }) {
  const [pad, setPad] = useState("");
  return (
    <div className="mt-6 space-y-3">
      {q.hint && (
        <Collapse title={<span className="inline-flex items-center gap-2"><Icon name="bulb" size={16} /> Formule-hint</span>}>
          <Md text={q.hint} className="text-[15px] text-fg-2" />
        </Collapse>
      )}
      <label className="block">
        <span className="mb-1.5 block text-[13px] text-fg-3">Kladblok (alleen voor jezelf, wordt niet nagekeken)</span>
        <textarea value={pad} onChange={(e) => setPad(e.target.value)} rows={3} placeholder="Reken hier mee…"
          className="w-full resize-y rounded-2xl bg-surface p-4 font-mono text-[14px] text-fg ring-1 ring-line outline-none placeholder:text-fg-3 focus:ring-2 focus:ring-accent" />
      </label>
    </div>
  );
}

/** Explanation block shown after submitting. */
export function Explanation({ q, defaultSimple = false }) {
  return (
    <div className="space-y-4">
      <section className="rounded-[var(--radius-card)] bg-accent/[0.07] p-5 ring-1 ring-accent/20">
        <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-accent">Uitleg</div>
        <Md text={q.explanation} className="text-[16px] leading-relaxed" />
      </section>
      {q.steps && (
        <section className="rounded-[var(--radius-card)] bg-surface p-5 ring-1 ring-line">
          <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3">Uitwerking</div>
          <Md text={q.steps} className="text-[15px] leading-relaxed [&_li]:my-1" />
        </section>
      )}
      <Collapse defaultOpen={defaultSimple} title={<span className="inline-flex items-center gap-2"><Icon name="sparkles" size={16} /> Leg simpeler uit (voorbeeld)</span>}>
        <Md text={q.simple_example} className="text-[16px] leading-relaxed" />
      </Collapse>
      {q.ref && <p className="text-[13px] text-fg-3">Bron: {q.ref}</p>}
    </div>
  );
}
