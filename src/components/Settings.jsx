import { useRef, useState } from "react";
import { COURSE_ID } from "../lib/course.js";
import { rememberCourse } from "../lib/course.js";
import { exportBackup, readBackup, restoreBackup } from "../lib/persistence.js";
import { defaultState } from "../lib/store.js";

function toLocalInput(ts) {
  const off = new Date(ts).getTimezoneOffset() * 60000;
  return new Date(ts - off).toISOString().slice(0, 16);
}

const field = "rounded-lg bg-surface-2 px-2.5 py-1.5 text-fg ring-1 ring-line";

export default function Settings({ state, setState, revlog, setRevlog, courses, storage }) {
  const fileRef = useRef(null);
  const [msg, setMsg] = useState(null);

  const onImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const data = await readBackup(file, COURSE_ID);
      const n = Object.keys(data.state.items || {}).length;
      if (!confirm(`Back-up van ${new Date(data.exportedAt).toLocaleString("nl-NL")} terugzetten (${n} vragen, ${data.revlog?.length ?? 0} antwoorden)? Je huidige voortgang wordt vervangen.`)) return;
      const restored = await restoreBackup(COURSE_ID, data, defaultState);
      setState(restored.state);
      setRevlog(restored.revlog);
      setMsg({ ok: true, text: "Back-up teruggezet." });
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    }
  };

  return (
    <div className="grid gap-4 px-6 pb-4 text-[14px] md:grid-cols-3">
      <section className="space-y-2">
        <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3">Vak en tentamen</h3>
        <label className="flex items-center gap-2 text-fg-2">Vak
          <select className={field} value={COURSE_ID} onChange={(e) => { rememberCourse(e.target.value); location.reload(); }}>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-fg-2">Tentamen
          <input type="datetime-local" value={toLocalInput(state.examAt)} className={field}
            onChange={(e) => e.target.value && setState((x) => ({ ...x, examAt: new Date(e.target.value).getTime() }))} />
        </label>
        <label className="flex items-center gap-2 text-fg-2">
          <input type="checkbox" checked={state.coverMode !== "off"} onChange={(e) => setState((x) => ({ ...x, coverMode: e.target.checked ? "auto" : "off" }))} />
          "Verberg opties eerst" automatisch bij herhalingen
        </label>
      </section>
      <section className="space-y-2">
        <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3">Back-up</h3>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-full bg-accent-btn px-4 py-1.5 font-medium text-white" onClick={() => exportBackup(COURSE_ID, state, revlog)}>Export JSON</button>
          <button className="rounded-full bg-surface-2 px-4 py-1.5 font-medium text-fg ring-1 ring-line" onClick={() => fileRef.current?.click()}>Import JSON</button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={onImport} />
        </div>
        {msg && <p className={msg.ok ? "text-ok" : "text-bad"}>{msg.text}</p>}
        <p className="text-[12px] text-fg-3">Exporteer af en toe: het bestand bevat je voortgang én het volledige antwoordlogboek ({revlog.length} antwoorden).</p>
      </section>
      <section className="space-y-2">
        <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3">Opslag</h3>
        <p className="text-fg-2">
          {storage.mode === "indexeddb" ? "IndexedDB" : "localStorage (IndexedDB niet beschikbaar)"}
          {storage.persisted ? " · permanent (wordt niet automatisch gewist)" : " · niet als permanent gemarkeerd door de browser"}
        </p>
        <button className="text-bad hover:underline"
          onClick={() => confirm("Alle voortgang van dit vak wissen? Exporteer eerst een back-up als je hem wilt bewaren.") && setState({ ...defaultState(), examAt: state.examAt })}>
          Voortgang wissen
        </button>
      </section>
    </div>
  );
}
