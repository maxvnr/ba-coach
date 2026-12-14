import { progressOf, statusOf, STATUS_COLOR, STATUS_LABEL } from "../lib/store.js";
import { Btn, Chip, Collapse, Md } from "../components/ui.jsx";

function when(p) {
  const st = statusOf(p);
  if (st === "new") return "";
  if (st === "ready") return "mock exam only";
  if (st === "weak") return "after 2 other questions";
  const m = Math.round((p.nextReviewTime - Date.now()) / 60000);
  return m <= 0 ? "now" : `in ${m} min`;
}

function Row({ item, state, openItem }) {
  const p = progressOf(state, item.id);
  const st = statusOf(p);
  return (
    <li className="flex items-start gap-4 py-2">
      <span className={`mt-3 w-28 shrink-0 rounded-full px-2.5 py-0.5 text-center text-[12px] font-medium ${STATUS_COLOR[st]}`}>
        {STATUS_LABEL[st]}{p.mastery != null && <span className="tabular"> · {p.mastery}</span>}
      </span>
      <div className="min-w-0 flex-1">
        <Collapse title={<span className="text-fg">{item.question}</span>}>
          <Md text={item.short_answer || item.model_answer} className="text-[15px]" />
          {item.red.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{item.red.map((t) => <Chip key={t} tone="red">{t}</Chip>)}</div>}
          <p className="mt-3 text-[13px] text-fg-3">Useful terms: {item.keywords.join(" · ")}</p>
        </Collapse>
      </div>
      <span className="mt-3.5 hidden w-36 shrink-0 text-right text-[12px] text-fg-3 md:block">{p.attempts ? `${p.attempts}× · ${when(p)}` : ""}</span>
      <Btn variant="ghost" className="mt-0.5 shrink-0" onClick={() => openItem(item.id)} title={`Practice ${item.label}`}>Practice</Btn>
    </li>
  );
}

export default function Overview({ items, state, openItem }) {
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-12">
        <h1 className="text-[34px] font-semibold tracking-tight">All questions</h1>
        <p className="mt-2 text-[17px] text-fg-2">The 20 exam questions, with your progress.</p>
        <ul className="mt-8 divide-y divide-line">{items.exam.map((i) => <Row key={i.id} item={i} state={state} openItem={openItem} />)}</ul>
        <h2 className="mt-16 text-[22px] font-semibold tracking-tight">Red terms bonus <span className="font-normal text-fg-3 tabular">{items.bonus.length}</span></h2>
        <p className="mt-1 text-[15px] text-fg-2">Red slide terms that aren't in the 20 questions. They come automatically once the 20 questions are on track.</p>
        <ul className="mt-6 divide-y divide-line">{items.bonus.map((i) => <Row key={i.id} item={i} state={state} openItem={openItem} />)}</ul>
      </div>
    </div>
  );
}
