import { useMemo } from "react";
import { BY_ID, QUESTIONS } from "../lib/store.js";
import { brier, CBM_PROB, conceptConfusion, expectedGrade, riskQuestions } from "../lib/insights.js";
import { CBM, normalize, projectR } from "../lib/schedule.js";
import { Eyebrow } from "../components/ui.jsx";

const pct = (x) => (x == null ? "–" : `${Math.round(x * 100)}%`);
const tone = (g) => (g >= 8 ? "text-ok" : g >= 5.5 ? "text-warn" : "text-bad");

export default function Insights({ state, revlog, openItem }) {
  const g = expectedGrade(QUESTIONS, state.items, state.examAt);
  const b = useMemo(() => brier(revlog), [revlog]);
  const confusion = useMemo(() => conceptConfusion(revlog, BY_ID), [revlog]);
  const risks = riskQuestions(QUESTIONS, state.items, state.examAt);
  const bins = [[0, 0.5], [0.5, 0.7], [0.7, 0.8], [0.8, 1.01]].map(([lo, hi]) => ({
    lo, hi, n: QUESTIONS.filter((q) => { const p = normalize(state.items[q.id], state.examAt); const R = projectR(p, state.examAt); return p.status !== "new" && R >= lo && R < hi; }).length,
  }));
  const unseen = QUESTIONS.filter((q) => normalize(state.items[q.id], state.examAt).status === "new").length;
  const seenQs = QUESTIONS.filter((q) => normalize(state.items[q.id], state.examAt).status !== "new");
  const wooclap = QUESTIONS.filter((q) => q.source === "Wooclap");
  const wooSeen = wooclap.filter((q) => normalize(state.items[q.id], state.examAt).status !== "new").length;
  const scopes = [
    ["Alle tentamenstof", `${QUESTIONS.length} vragen, ook de ${unseen} die je nog niet gezien hebt`, g],
    ["Wat je al geoefend hebt", `${seenQs.length} vragen`, seenQs.length ? expectedGrade(seenQs, state.items, state.examAt) : null],
    ["Wooclap-oefententamen", `de 37 officiële vragen, ${wooSeen} geoefend`, expectedGrade(wooclap, state.items, state.examAt)],
  ];
  const targets = [...new Set(confusion.map((c) => c.target))].slice(0, 8);
  const chosen = [...new Set(confusion.map((c) => c.chosen))].slice(0, 8);
  const cell = (t, c) => confusion.find((x) => x.target === t && x.chosen === c)?.n ?? 0;
  const maxCell = Math.max(1, ...confusion.map((c) => c.n));

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl space-y-5 px-6 pb-28 pt-8">
        <h1 className="text-[28px] font-semibold tracking-tight">Analyse</h1>

        <section className="rounded-[var(--radius-card)] bg-surface p-6 ring-1 ring-line">
          <Eyebrow>Verwacht cijfer donderdag 12:00</Eyebrow>
          <table className="mt-2 w-full text-[14px]">
            <thead>
              <tr className="text-left text-[12px] text-fg-3">
                <th className="pb-2 font-medium">Als het tentamen gaat over…</th>
                <th className="pb-2 text-right font-medium" title="Je ruwe score min de gokkans, lineair van 1 tot 10">Gokcorrectie</th>
                <th className="pb-2 text-right font-medium" title="Leidse cesuur: 5,5 bij gokkans + 55% van de rest">Cesuur 55%</th>
                <th className="pb-2 text-right font-medium">Ruw goed</th>
              </tr>
            </thead>
            <tbody>
              {scopes.map(([label, sub, r]) => (
                <tr key={label} className="border-t border-line">
                  <td className="py-2.5"><div className="text-fg">{label}</div><div className="text-[12px] text-fg-3">{sub}</div></td>
                  <td className={`py-2.5 text-right text-[22px] font-semibold tabular ${r ? tone(r.threshold) : "text-fg-3"}`}>{r ? r.threshold.toFixed(1) : "–"}</td>
                  <td className={`py-2.5 text-right text-[22px] font-semibold tabular ${r ? tone(r.cesuur) : "text-fg-3"}`}>{r ? r.cesuur.toFixed(1) : "–"}</td>
                  <td className="py-2.5 text-right tabular text-fg-2">{r ? pct(r.raw) : "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 space-y-2 text-[13px] leading-relaxed text-fg-2">
            <p><b className="text-fg">Wat telt:</b> per vraag de kans dat je hem donderdag om 12:00 nog weet (de vergeetcurve), plus de kans dat je hem goed gokt. Ook een vraag die je nu goed hebt, telt daarom niet als 100%: zonder herhaling zakt hij richting donderdag. Vragen die je nog niet gezien hebt, tellen als puur gokken (25% bij vier opties).</p>
            <p><b className="text-fg">Gokcorrectie (kennisdrempel):</b> bij meerkeuze haal je met blind gokken al zo'n 25%. Dat telt als een 1,0; 100% goed is een 10. Daartussen loopt het cijfer gelijk op, dus een 5,5 ligt bij 62,5% goed.</p>
            <p><b className="text-fg">Cesuur 55%:</b> de Leidse methode legt de voldoende (5,5) op de gokkans plus 55% van de rest: 25% + 0,55 × 75% = 66,25% goed. Daaronder loopt het cijfer naar 1, daarboven naar 10. Dit is strenger; welke methode jullie docent gebruikt, staat in de tentameninstructie.</p>
            <p className="text-fg-3">{unseen} {unseen === 1 ? "vraag" : "vragen"} nog niet gezien · {g.risky} geziene {g.risky === 1 ? "vraag" : "vragen"} met minder dan 80% kans dat je {g.risky === 1 ? "hem" : "ze"} donderdag nog weet.</p>
          </div>
        </section>

        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-[var(--radius-card)] bg-surface p-6 ring-1 ring-line">
            <Eyebrow>Kalibratie per zekerheidsniveau</Eyebrow>
            {b.N === 0 ? <p className="text-[14px] text-fg-3">Nog geen antwoorden met een zekerheidsknop.</p> : (
              <>
                {b.overconfident && (
                  <div role="alert" className="mb-3 rounded-xl border-2 border-bad bg-bad/15 p-3 text-[14px] text-red-term">
                    <b>Overmoed:</b> op 'Zeker'-vragen scoor je {pct(b.levels[3].acc)}, terwijl 'Zeker' meer dan 80% betekent. Kies vaker 'Redelijk' of herhaal deze stof.
                  </div>
                )}
                <ul className="space-y-3">
                  {[1, 2, 3].map((c) => {
                    const L = b.levels[c];
                    return (
                      <li key={c} className="text-[13px]">
                        <div className="flex justify-between text-fg-2"><span>{CBM[c].label} ({CBM[c].range}) · doel {pct(CBM_PROB[c])}</span><span className="tabular text-fg">{L.n ? `${pct(L.acc)} goed · n = ${L.n}` : "geen data"}</span></div>
                        <div className="relative mt-1 h-2 rounded-full bg-surface-3">
                          {L.n > 0 && <div className={`h-full rounded-full ${Math.abs(L.acc - CBM_PROB[c]) <= 0.1 ? "bg-ok" : "bg-warn"}`} style={{ width: `${L.acc * 100}%` }} />}
                          <div className="absolute top-[-3px] h-[14px] w-0.5 bg-fg" style={{ left: `${CBM_PROB[c] * 100}%` }} title="doel" />
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <dl className="mt-4 grid grid-cols-4 gap-2 text-center text-[12px]">
                  {[["Brier", b.bs, "lager = beter"], ["Reliability", b.rel, "kalibratiefout ↓"], ["Resolution", b.res, "onderscheid ↑"], ["Uncertainty", b.unc, "basis"]].map(([k, v, h]) => (
                    <div key={k} className="rounded-xl bg-surface-2 p-2"><dt className="text-fg-3">{k}</dt><dd className="text-[16px] font-semibold tabular text-fg">{v.toFixed(3)}</dd><dd className="text-fg-3">{h}</dd></div>
                  ))}
                </dl>
                <p className="mt-2 text-[12px] text-fg-3">Brier = Reliability − Resolution + Uncertainty (Murphy, 1973), over {b.N} antwoorden. Ankers: Gok = 0,50 · Redelijk = 0,75 · Zeker = 0,90.</p>
              </>
            )}
          </section>

          <section className="rounded-[var(--radius-card)] bg-surface p-6 ring-1 ring-line">
            <Eyebrow>Ophaalkans op het tentamen (geziene vragen)</Eyebrow>
            <ul className="space-y-2 text-[13px]">
              {bins.map(({ lo, hi, n }) => (
                <li key={lo} className="flex items-center gap-3">
                  <span className="w-24 text-fg-2">{hi > 1 ? "≥ 80%" : `${lo * 100}–${hi * 100}%`}</span>
                  <div className="h-2 flex-1 rounded-full bg-surface-3"><div className={`h-full rounded-full ${lo >= 0.8 ? "bg-ok" : lo >= 0.7 ? "bg-warn" : "bg-bad"}`} style={{ width: `${(n / Math.max(1, QUESTIONS.length - unseen)) * 100}%` }} /></div>
                  <span className="w-8 text-right tabular text-fg">{n}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[12px] text-fg-3">Een vraag die je net goed had, zakt richting donderdag weer weg tenzij je hem na slaap opnieuw ophaalt.</p>
          </section>
        </div>

        <section className="rounded-[var(--radius-card)] bg-surface p-6 ring-1 ring-line">
          <Eyebrow>Concept-verwarringsmatrix</Eyebrow>
          {!confusion.length ? <p className="text-[14px] text-fg-3">Nog geen foute keuzes met een herkenbaar concept. Zodra je een afleider aanklikt (bijv. 'Recall' bij een precision-vraag), verschijnt hij hier.</p> : (
            <div className="overflow-x-auto">
              <table className="text-[12px]">
                <thead><tr><th className="p-1.5 text-left text-fg-3">doelconcept ↓ / gekozen afleider →</th>{chosen.map((c) => <th key={c} className="p-1.5 text-left font-medium text-fg-2">{c}</th>)}</tr></thead>
                <tbody>
                  {targets.map((t) => (
                    <tr key={t}><th className="p-1.5 text-left font-medium text-fg-2">{t}</th>
                      {chosen.map((c) => { const n = cell(t, c); return <td key={c} className="p-1.5 text-center tabular" style={{ background: n ? `rgba(255,69,58,${0.15 + 0.6 * (n / maxCell)})` : undefined }}>{n || ""}</td>; })}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-[12px] text-fg-3">Meest verwisseld: {confusion.slice(0, 3).map((c) => `${c.target} ↔ ${c.chosen} (${c.n}×)`).join(" · ")}</p>
            </div>
          )}
        </section>

        <section className="rounded-[var(--radius-card)] bg-surface p-6 ring-1 ring-line">
          <Eyebrow>Valkuilen & misconcepties ({risks.filter((r) => r.p.leech || r.p.highConfidenceError).length}) · risicovragen ({risks.length})</Eyebrow>
          {!risks.length ? <p className="text-[14px] text-fg-3">Geen risicovragen: alles wat je gezien hebt heeft R̂ ≥ 0,80.</p> : (
            <ul className="divide-y divide-line">
              {risks.slice(0, 30).map(({ q, p, R }) => (
                <li key={q.id}>
                  <button onClick={() => openItem(q.id)} className="flex w-full items-center gap-3 py-2 text-left text-[14px] hover:text-accent">
                    <span className="w-12 shrink-0 tabular text-fg-3">{pct(R)}</span>
                    <span className="flex-1 truncate">{q.question.split("\n")[0]}</span>
                    {p.highConfidenceError && <span className="rounded-full bg-bad/15 px-2 py-0.5 text-[11px] text-red-term">stellig fout</span>}
                    {p.leech && <span className="rounded-full bg-bad/15 px-2 py-0.5 text-[11px] text-red-term">valkuil</span>}
                    {p.lapseCount > 0 && <span className="text-[11px] text-fg-3">{p.lapseCount}× fout</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
