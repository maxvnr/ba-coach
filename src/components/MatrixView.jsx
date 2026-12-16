import { useState } from "react";

/** Parse the first markdown table in a question: { rows, cols, cells }. */
function parseTable(md) {
  const lines = (md || "").split("\n").filter((l) => l.trim().startsWith("|"));
  if (lines.length < 3) return null;
  const split = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim().replace(/\*\*/g, ""));
  const cols = split(lines[0]).slice(1);
  const body = lines.slice(2).map(split);
  const cells = body.map((r) => r.slice(1).map((v) => Number(v)));
  if (cells.some((r) => r.some((v) => !Number.isFinite(v)))) return null;
  return { rows: body.map((r) => r[0]), cols, cells };
}

/** Matrix data for a question, or null when it has no full confusion matrix. */
export function matrixOf(q) {
  if (q.matrix) return q.matrix;
  const c = q.check;
  if (c?.kind !== "confusion") return null;
  const t = parseTable(q.question);
  if (!t || t.cells.length !== c.matrix.length) return null;
  return { ...t, cells: c.matrix, orientation: c.orientation ?? "rows_predicted", cls: c.cls, metric: c.metrics[0] };
}

const r3 = (x) => Math.round(x * 1000) / 1000;

/**
 * Confusion-matrix cell highlighter: TP (numerator) in green, the denominator row or column
 * in amber, and it follows the orientation (rows = predicted, or sklearn: rows = actual).
 */
export default function MatrixView({ q }) {
  const m = matrixOf(q);
  const [metric, setMetric] = useState(m?.metric ?? "precision");
  if (!m) return null;
  const { cells, rows, cols, cls: k } = m;
  const rowsPred = m.orientation !== "rows_actual";
  const n = cells.length;
  const rowSum = cells[k].reduce((a, b) => a + b, 0);
  const colSum = cells.reduce((a, r) => a + r[k], 0);
  const predictedLine = rowsPred ? "row" : "col";
  const tp = cells[k][k];
  const predSum = rowsPred ? rowSum : colSum;
  const actSum = rowsPred ? colSum : rowSum;
  const diag = cells.reduce((a, r, i) => a + r[i], 0);
  const total = cells.reduce((a, r) => a + r.reduce((x, y) => x + y, 0), 0);
  const P = tp / predSum, R = tp / actSum;
  const line = metric === "precision" ? predictedLine : metric === "recall" ? (predictedLine === "row" ? "col" : "row") : null;
  const formula = {
    precision: `Precision = TP / alles voorspeld als deze klasse = ${tp} / ${predSum} = ${r3(P)}`,
    recall: `Recall = TP / alles wat echt deze klasse is = ${tp} / ${actSum} = ${r3(R)}`,
    f1: `F1 = 2·P·R / (P + R) = 2·${r3(P)}·${r3(R)} / ${r3(P + R)} = ${r3((2 * P * R) / (P + R))}`,
    accuracy: `Accuracy = diagonaal / totaal = ${diag} / ${total} = ${r3(diag / total)}`,
  }[metric];
  const tone = (i, j) => {
    if (metric === "accuracy") return i === j ? "bg-ok/25 text-ok font-semibold" : "";
    if (i === k && j === k) return "bg-ok/25 text-ok font-semibold";
    const inPred = predictedLine === "row" ? i === k : j === k;
    const inAct = predictedLine === "row" ? j === k : i === k;
    if (metric === "f1" && (inPred || inAct)) return "bg-warn/15 text-warn";
    if (line === "row" && i === k) return "bg-warn/20 text-warn";
    if (line === "col" && j === k) return "bg-warn/20 text-warn";
    return "";
  };
  return (
    <section className="rounded-[var(--radius-card)] bg-surface p-5 ring-1 ring-line">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3">Cel-markeerder</span>
        <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-[12px] text-fg-2">{rowsPred ? "rijen = voorspeld (L03/L04-slide)" : "rijen = echt (sklearn)"}</span>
        <div className="ml-auto flex gap-1">
          {["precision", "recall", "f1", "accuracy"].map((x) => (
            <button key={x} onClick={() => setMetric(x)} aria-pressed={metric === x}
              className={`rounded-full px-2.5 py-1 text-[12px] font-medium ${metric === x ? "bg-accent-btn text-white" : "bg-surface-2 text-fg-2 hover:text-fg"}`}>
              {x === "f1" ? "F1" : x[0].toUpperCase() + x.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="text-[14px] tabular">
          <thead><tr><th className="p-2" />{cols.map((c) => <th key={c} className="p-2 text-left font-medium text-fg-2">{c}</th>)}</tr></thead>
          <tbody>
            {cells.slice(0, n).map((row, i) => (
              <tr key={i}>
                <th className="p-2 text-left font-medium text-fg-2">{rows[i]}</th>
                {row.map((v, j) => <td key={j} className={`rounded-md p-2 text-center transition-colors ${tone(i, j)}`}>{v}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[14px] text-fg"><span className="text-ok">Groen</span> = teller (TP{metric === "accuracy" ? "'s op de diagonaal" : ""}){metric !== "accuracy" && <>, <span className="text-warn">oranje</span> = noemer</>}. {formula}</p>
    </section>
  );
}
