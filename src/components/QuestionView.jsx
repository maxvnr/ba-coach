import DOMPurify from "dompurify";
import { useState } from "react";
import { isMulti } from "../lib/store.js";
import { displayCorrect, letterMap, LETTERS, remapLetters } from "../lib/letters.js";
import { CBM } from "../lib/schedule.js";
import { Collapse, Icon, Kbd, Md } from "./ui.jsx";


export function Figure({ svg }) {
  if (!svg) return null;
  const html = DOMPurify.sanitize(svg, { USE_PROFILES: { svg: true, svgFilters: true, html: true } });
  return <div className="my-6 overflow-x-auto rounded-2xl bg-surface p-4 ring-1 ring-line" dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Calm meta line: grey text, only "Meerdere antwoorden mogelijk" in the accent colour. */
export function TypeBadges({ q, leech }) {
  const meta = [q.calc ? "Rekenvraag" : null, q.source === "Wooclap" ? `Wooclap ${q.wooclap_no ?? ""}`.trim() : null].filter(Boolean).join(" · ");
  return (
    <div>
      {meta && <p className="text-[12px] tracking-wide text-fg-3">{meta}{leech && <span className="text-red-term"> · Valkuil</span>}</p>}
      {isMulti(q) && <p className="mt-2 text-[13px] font-semibold text-accent">Meerdere antwoorden mogelijk</p>}
    </div>
  );
}

/**
 * One question with its options.
 * order:   option ids in display order (shuffled per attempt); letters follow the display position
 * mode:    "answer" (choose) or "feedback" (after submit: colours + per-option feedback)
 * covered: options hidden until revealed ("Verberg opties eerst")
 */
export default function QuestionView({ q, order, selected, onToggle, mode, covered = false, onReveal, showKeys = false, children }) {
  const multi = isMulti(q);
  const done = mode === "feedback";
  const ids = order ?? q.options.map((o) => o.id);
  const byId = Object.fromEntries(q.options.map((o) => [o.id, o]));
  return (
    <div>
      <Md text={q.question} className="mt-4 text-[21px] font-medium leading-[1.45] tracking-tight [&_p]:my-3 [&_table]:text-[16px] [&_table]:font-normal" />
      <Figure svg={q.figure} />
      {children}

      {covered && !done ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line-strong p-6 text-center">
          <p className="text-[15px] text-fg-2">Bedenk eerst zelf het antwoord. Zie je het voor je?</p>
          <button onClick={onReveal} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-surface-2 px-5 text-[15px] font-medium text-fg ring-1 ring-line hover:bg-surface-3">
            Toon opties <Kbd>Spatie</Kbd>
          </button>
        </div>
      ) : (
        <fieldset className="mt-6">
          <legend className="sr-only">{multi ? "Kies alle juiste antwoorden" : "Kies één antwoord"}</legend>
          <div className="space-y-2.5">
            {ids.map((id, i) => (
              <Option key={id} q={q} o={byId[id]} letter={LETTERS[i]} index={i} multi={multi} checked={selected.includes(id)} done={done}
                showKey={showKeys && !done} onToggle={() => !done && onToggle(id)} />
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}

function Option({ q, o, letter, index, multi, checked, done, showKey, onToggle }) {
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
          {checked && multi ? <Icon name="check" size={14} /> : letter}
        </span>
        <span className="flex-1 text-[16px] leading-relaxed text-fg">
          <span className="sr-only">{letter}. </span>{o.text}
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

/** Certainty (Gardner-Medwin CBM) as a compact segmented control; ranges and keys in the tooltip. */
export function CbmButtons({ value, onChange, disabled }) {
  const keys = { 1: "Z", 2: "X", 3: "C" };
  return (
    <div role="radiogroup" aria-label="Hoe zeker ben je?" className={`inline-flex rounded-full bg-surface-2 p-0.5 ${disabled ? "opacity-50" : ""}`}>
      {[1, 2, 3].map((c) => (
        <button key={c} role="radio" aria-checked={value === c} disabled={disabled} onClick={() => onChange(c)}
          title={`${CBM[c].label}: ${CBM[c].range} zeker · goed ${CBM[c].right > 0 ? "+" : ""}${CBM[c].right}, fout ${CBM[c].wrong} · toets ${keys[c]}`}
          className={`min-h-8 rounded-full px-3.5 text-[13px] font-medium transition-colors ${value === c ? "bg-surface-3 text-fg shadow-sm" : "text-fg-3 hover:text-fg"}`}>
          {CBM[c].label}
        </button>
      ))}
    </div>
  );
}

/** Explanation block shown after submitting; letter references follow the shuffled order. */
export function Explanation({ q, order, defaultSimple = false, children }) {
  const map = letterMap(order ?? q.options.map((o) => o.id));
  return (
    <div className="space-y-4">
      <section className="rounded-[var(--radius-card)] bg-accent/[0.07] p-5 ring-1 ring-accent/20">
        <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-accent">Uitleg · juist: {displayCorrect(q, map)}</div>
        <Md text={remapLetters(q.explanation, map, q.remap_letters !== false)} className="text-[16px] leading-relaxed" />
      </section>
      {children}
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

/** Hint + scratchpad for calculation questions (the calculator is added next to it in Study). */
export function CalcHint({ q }) {
  if (!q.hint) return null;
  return (
    <div className="mt-6">
      <Collapse title={<span className="inline-flex items-center gap-2"><Icon name="bulb" size={16} /> Formule-hint</span>}>
        <Md text={q.hint} className="text-[15px] text-fg-2" />
      </Collapse>
    </div>
  );
}

