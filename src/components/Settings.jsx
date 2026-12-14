import { defaultState } from "../lib/store.js";
import { Icon } from "./ui.jsx";

function toLocalInput(ts) {
  const off = new Date(ts).getTimezoneOffset() * 60000;
  return new Date(ts - off).toISOString().slice(0, 16);
}

const input = "rounded bg-surface-2 px-2 py-1 text-fg";

export default function Settings({ state, setState, bonusCount }) {
  const set = (patch) => setState((s) => ({ ...s, ...patch }));
  const blocks = state.fixedBlocks || [];
  const setBlock = (id, patch) => set({ fixedBlocks: blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)) });

  return (
    <div className="mt-3 space-y-3 rounded-xl border border-line bg-surface p-3 text-sm">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <label className="flex items-center gap-2">Exam:
          <input type="datetime-local" value={toLocalInput(state.examAt)} className={input}
            onChange={(e) => e.target.value && set({ examAt: new Date(e.target.value).getTime() })} />
        </label>
        <label className="flex items-center gap-2">Bedtime:
          <input type="time" value={state.bedTime} className={input} onChange={(e) => e.target.value && set({ bedTime: e.target.value })} />
        </label>
        <label className="flex items-center gap-2">Wake up:
          <input type="time" value={state.wakeTime} className={input} onChange={(e) => e.target.value && set({ wakeTime: e.target.value })} />
        </label>
      </div>

      <div>
        <div className="mb-1 text-fg-2">Exam morning</div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <label className="flex items-center gap-2">Breakfast & get ready
            <input type="number" min="0" max="180" value={state.readyMin} className={`${input} w-16`} onChange={(e) => set({ readyMin: Math.max(0, Number(e.target.value)) })} /> min
          </label>
          <label className="flex items-center gap-2">
            <input value={state.travelLabel} className={`${input} w-44`} onChange={(e) => set({ travelLabel: e.target.value })} />
            <input type="number" min="0" max="240" value={state.travelMin} className={`${input} w-16`} onChange={(e) => set({ travelMin: Math.max(0, Number(e.target.value)) })} /> min, door to exam room
          </label>
        </div>
      </div>

      <div>
        <div className="mb-1 text-fg-2">Fixed blocks today <span className="text-fg-3">(the plan studies around these)</span></div>
        <div className="space-y-1.5">
          {blocks.map((b) => (
            <div key={b.id} className="flex flex-wrap items-center gap-2">
              <input value={b.label} className={`${input} w-44`} onChange={(e) => setBlock(b.id, { label: e.target.value })} />
              <input type="time" value={b.start} className={input} onChange={(e) => e.target.value && setBlock(b.id, { start: e.target.value })} />
              <input type="number" min="5" max="600" step="5" value={b.min} className={`${input} w-16`} onChange={(e) => setBlock(b.id, { min: Math.max(0, Number(e.target.value)) })} />
              <span className="text-fg-3">min</span>
              <button onClick={() => set({ fixedBlocks: blocks.filter((x) => x.id !== b.id) })} aria-label={`Remove ${b.label}`} className="grid h-9 w-9 place-items-center rounded-full text-fg-3 hover:bg-surface-2 hover:text-bad"><Icon name="x" size={15} /></button>
            </div>
          ))}
          <button onClick={() => set({ fixedBlocks: [...blocks, { id: String(Date.now()), label: "Break", start: "20:00", min: 15 }] })}
            className="text-ok hover:text-ok">+ Add block</button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-3">
        <p className="text-fg-3">The {bonusCount} red terms bonus questions come automatically, in time left over after the 20 exam questions.</p>
        <button className="text-bad hover:text-bad"
          onClick={() => confirm("Erase all progress? This cannot be undone.") && setState({ ...defaultState(),
            examAt: state.examAt, bedTime: state.bedTime, wakeTime: state.wakeTime, fixedBlocks: state.fixedBlocks,
            readyMin: state.readyMin, travelMin: state.travelMin, travelLabel: state.travelLabel })}>
          Reset progress <span className="text-fg-3">(keeps these settings)</span>
        </button>
      </div>
    </div>
  );
}
