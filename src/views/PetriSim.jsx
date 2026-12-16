import { useMemo, useState } from "react";
import { enabledList, fire, mkey, NETS, properties } from "../lib/petri.js";
import { PetriSVG } from "../components/Visuals.jsx";
import { Btn, Icon } from "../components/ui.jsx";

/** Clickable token-firing simulator: click an enabled (green) transition to fire it. */
export default function PetriSim() {
  const [netId, setNetId] = useState("traffic");
  const net = NETS[netId];
  const [marking, setMarking] = useState(net.initial);
  const [history, setHistory] = useState([]);
  const props = useMemo(() => properties(net), [net]);
  const enabled = enabledList(net, marking);

  const choose = (id) => { setNetId(id); setMarking(NETS[id].initial); setHistory([]); };
  const onFire = (t) => {
    const next = fire(net, marking, t);
    setHistory((h) => [...h, { t, from: mkey(marking), to: mkey(next), prev: marking }]);
    setMarking(next);
  };
  const undo = () => { const last = history.at(-1); if (!last) return; setMarking(last.prev); setHistory((h) => h.slice(0, -1)); };
  const label = (t) => net.transitions[t].label ?? t;

  const Prop = ({ ok, name, detail }) => (
    <li className="flex items-start gap-2">
      <Icon name={ok ? "check" : "x"} size={16} className={`mt-0.5 ${ok ? "text-ok" : "text-red-term"}`} />
      <span><span className="font-medium text-fg">{name}</span> <span className="text-fg-3">{detail}</span></span>
    </li>
  );

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl px-6 pb-28 pt-8">
        <h1 className="text-[28px] font-semibold tracking-tight">Petri net simulator</h1>
        <p className="mt-1 text-[14px] text-fg-2">Klik op een groene (enabled) transitie om hem te laten vuren: één token uit elke input-place, één token in elke output-place.</p>
        <div className="mt-4 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Kies een net">
          {Object.entries(NETS).map(([id, n]) => (
            <button key={id} role="radio" aria-checked={netId === id} onClick={() => choose(id)}
              className={`min-h-9 rounded-full px-3.5 text-[13px] font-medium ${netId === id ? "bg-accent-btn text-white" : "bg-surface-2 text-fg-2 hover:text-fg"}`}>{n.title}</button>
          ))}
        </div>
        <p className="mt-3 text-[13px] text-fg-3">{net.note}</p>

        <div className="mt-4 rounded-2xl bg-surface p-4 ring-1 ring-line">
          <PetriSVG net={net} marking={marking} enabled={enabled} onFire={onFire} />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <section className="rounded-2xl bg-surface p-4 ring-1 ring-line">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3">Huidige marking</h2>
            <p className="mt-1 font-mono text-[15px] text-fg">[{mkey(marking) || "leeg"}]</p>
            <p className="mt-2 text-[13px] text-fg-2">Enabled: {enabled.length ? enabled.map(label).join(", ") : <span className="font-medium text-red-term">niets: dead state</span>}</p>
            <div className="mt-3 flex gap-2">
              <Btn variant="secondary" onClick={undo} disabled={!history.length}>Stap terug</Btn>
              <Btn variant="subtle" onClick={() => choose(netId)}>Reset</Btn>
            </div>
          </section>
          <section className="rounded-2xl bg-surface p-4 ring-1 ring-line">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3">Gevuurde stappen</h2>
            {!history.length ? <p className="mt-1 text-[13px] text-fg-3">Nog niets gevuurd.</p> : (
              <ol className="mt-1 max-h-48 space-y-0.5 overflow-y-auto font-mono text-[12px] text-fg-2">
                {history.map((h, i) => <li key={i}>{i + 1}. [{h.from}] —{label(h.t)}→ [{h.to}]</li>)}
              </ol>
            )}
          </section>
          <section className="rounded-2xl bg-surface p-4 ring-1 ring-line">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3">Eigenschappen (hele reachability graph)</h2>
            <ul className="mt-2 space-y-1.5 text-[13px]">
              <Prop ok={props.bounded} name={props.bounded ? `${props.k}-bounded` : "Unbounded"} detail={`· ${props.states} bereikbare markings`} />
              <Prop ok={props.safe} name="Safe (1-bounded)" detail={props.safe ? "· nooit > 1 token per place" : `· tot ${props.k} tokens in één place`} />
              <Prop ok={props.deadlockFree} name="Deadlock-free" detail={props.deadlockFree ? "· altijd iets enabled" : `· dead state: [${props.dead[0]}]`} />
              <Prop ok={props.live} name="Live" detail="· elke transitie kan altijd weer enabled worden" />
              <Prop ok={props.wf} name="WF-net" detail="· één bron i en één eind o" />
              <Prop ok={props.sound} name="Sound" detail="· safe, proper completion, option to complete, geen dode transities" />
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
