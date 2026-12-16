import { useState } from "react";
import { Icon, Kbd } from "./ui.jsx";

// Safe expression evaluator (no eval): numbers (dot or comma), + − × ÷ ^, parentheses,
// log / log10, ln, sqrt, exp, abs, and the constants e and pi.
const FNS = { log: Math.log10, log10: Math.log10, ln: Math.log, sqrt: Math.sqrt, exp: Math.exp, abs: Math.abs };

export function evaluate(src) {
  const s = src.replace(/,/g, ".").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/\s+/g, "");
  let i = 0;
  const peek = () => s[i];
  const expect = (c) => { if (s[i] !== c) throw new Error(`verwacht '${c}'`); i++; };
  function expr() { let v = term(); while (peek() === "+" || peek() === "-") { const op = s[i++]; const r = term(); v = op === "+" ? v + r : v - r; } return v; }
  function term() { let v = power(); while (peek() === "*" || peek() === "/") { const op = s[i++]; const r = power(); v = op === "*" ? v * r : v / r; } return v; }
  function power() { const b = unary(); if (peek() === "^") { i++; return b ** power(); } return b; }
  function unary() { if (peek() === "-") { i++; return -unary(); } if (peek() === "+") { i++; return unary(); } return atom(); }
  function atom() {
    if (peek() === "(") { i++; const v = expr(); expect(")"); return v; }
    const num = /^\d*\.?\d+(e[+-]?\d+)?/i.exec(s.slice(i));
    if (num) { i += num[0].length; return Number(num[0]); }
    const id = /^[a-z]+\d*/i.exec(s.slice(i));
    if (id) {
      const name = id[0].toLowerCase();
      i += id[0].length;
      if (name === "e") return Math.E;
      if (name === "pi") return Math.PI;
      if (FNS[name]) { expect("("); const v = expr(); expect(")"); return FNS[name](v); }
      throw new Error(`onbekend: ${name}`);
    }
    throw new Error("onvolledige som");
  }
  const v = expr();
  if (i !== s.length) throw new Error(`onverwacht '${s[i]}'`);
  return v;
}

/** Collapsible scratchpad + mini calculator next to calculation questions (toggle with S). */
export default function ScratchPanel({ open, setOpen }) {
  const [pad, setPad] = useState("");
  const [expr, setExpr] = useState("");
  const [hist, setHist] = useState([]);
  let preview = null;
  try { preview = expr.trim() ? evaluate(expr) : null; } catch { preview = null; }
  const run = () => {
    try {
      const v = evaluate(expr);
      setHist((h) => [{ expr, v }, ...h].slice(0, 6));
      setExpr("");
    } catch (e) {
      setHist((h) => [{ expr, err: e.message }, ...h].slice(0, 6));
    }
  };
  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-full bg-surface-2 px-3.5 text-[13px] font-medium text-fg-2 ring-1 ring-line hover:text-fg">
        <Icon name="plus" size={14} /> Kladblok + rekenmachine <Kbd>S</Kbd>
      </button>
    );
  }
  return (
    <section className="mt-4 grid gap-3 rounded-2xl bg-surface p-4 ring-1 ring-line md:grid-cols-2" aria-label="Kladblok en rekenmachine">
      <label className="block">
        <span className="mb-1 flex items-center justify-between text-[12px] text-fg-3">Kladblok <button onClick={() => setOpen(false)} className="underline">verbergen (S)</button></span>
        <textarea value={pad} onChange={(e) => setPad(e.target.value)} rows={6} placeholder="Reken hier mee…"
          className="w-full resize-y rounded-xl bg-surface-2 p-3 font-mono text-[13px] text-fg ring-1 ring-line outline-none focus:ring-2 focus:ring-accent" />
      </label>
      <div>
        <span className="mb-1 block text-[12px] text-fg-3">Rekenmachine: log() = log₁₀, ln(), sqrt(), exp(), ^</span>
        <form onSubmit={(e) => { e.preventDefault(); run(); }} className="flex gap-2">
          <input value={expr} onChange={(e) => setExpr(e.target.value)} placeholder="bijv. (1+log(3))*log(1e6/100)" aria-label="Som"
            className="min-w-0 flex-1 rounded-xl bg-surface-2 px-3 py-2 font-mono text-[13px] text-fg ring-1 ring-line outline-none focus:ring-2 focus:ring-accent" />
          <button className="rounded-xl bg-accent-btn px-3 text-[13px] font-medium text-white">=</button>
        </form>
        {preview != null && Number.isFinite(preview) && <p className="mt-1 font-mono text-[13px] text-fg-3">= {+preview.toFixed(6)}</p>}
        <ul className="mt-2 space-y-1 font-mono text-[13px]">
          {hist.map((h, i) => (
            <li key={i} className="flex justify-between gap-2"><span className="truncate text-fg-3">{h.expr}</span>
              <span className={h.err ? "text-bad" : "text-fg"}>{h.err ? h.err : +h.v.toFixed(6)}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
