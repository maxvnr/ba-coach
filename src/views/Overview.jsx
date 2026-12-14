import { useState } from "react";
import { progressOf, statusOf, STATUS_COLOR, STATUS_LABEL, STATUS_BAR } from "../lib/store.js";
import { Btn, Chip, Collapse } from "../components/ui.jsx";
import MiniCard, { Bullets, Line } from "../components/MiniCard.jsx";
import Segmented from "../components/Segmented.jsx";

function when(p) {
  const st = statusOf(p);
  if (st === "new") return "";
  if (st === "ready") return "mock exam only";
  if (st === "weak") return "soon";
  const m = Math.round((p.nextReviewTime - Date.now()) / 60000);
  return m <= 0 ? "now" : `in ${m} min`;
}

/** Cheat sheet: question, 1-3 bullets, mnemonic. Built to scroll through all 20 in 5 minutes. */
function CheatRow({ item, n, state, title }) {
  const st = statusOf(progressOf(state, item.id));
  const card = item.card;
  return (
    <li className="py-6">
      <div className="flex items-baseline gap-3">
        <span className={`h-2 w-2 shrink-0 rounded-full ${STATUS_BAR[st]}`} title={STATUS_LABEL[st]} aria-label={STATUS_LABEL[st]} />
        <span className="w-6 shrink-0 text-[13px] text-fg-3 tabular">{n}</span>
        <h3 className="text-[19px] font-semibold leading-snug tracking-tight">{title ?? item.question}</h3>
      </div>
      {card ? (
        <div className="ml-[52px] mt-3 space-y-2.5">
          <Bullets items={card.cheat} className="text-[16px] leading-relaxed text-fg-2" />
          {card.mnemonic && <p className="text-[14px] text-warn [&_strong]:font-semibold"><Line text={card.mnemonic} /></p>}
        </div>
      ) : (
        <p className="ml-[52px] mt-3 text-[15px] text-fg-2">{item.keywords.join(" · ")}</p>
      )}
    </li>
  );
}

function ProgressRow({ item, state, openItem }) {
  const p = progressOf(state, item.id);
  const st = statusOf(p);
  return (
    <li className="flex items-start gap-4 py-2">
      <span className={`mt-3 w-28 shrink-0 rounded-full px-2.5 py-0.5 text-center text-[12px] font-medium ${STATUS_COLOR[st]}`}>
        {STATUS_LABEL[st]}{p.mastery != null && <span className="tabular"> · {p.mastery}</span>}
      </span>
      <div className="min-w-0 flex-1">
        <Collapse title={<span className="text-fg">{item.question}</span>}>
          {item.card ? <MiniCard card={item.card} /> : <p className="text-[15px] text-fg-2">{item.keywords.join(" · ")}</p>}
          {item.red.length > 0 && <div className="mt-5 flex flex-wrap gap-1.5">{item.red.map((t) => <Chip key={t} tone="red">{t}</Chip>)}</div>}
        </Collapse>
      </div>
      <span className="mt-3.5 hidden w-32 shrink-0 text-right text-[12px] text-fg-3 md:block">{p.attempts ? `${p.attempts}× · ${when(p)}` : ""}</span>
      <Btn variant="ghost" className="mt-0.5 shrink-0" onClick={() => openItem(item.id)} title={`Practice ${item.label}`}>Practice</Btn>
    </li>
  );
}

export default function Overview({ items, state, openItem }) {
  const [mode, setMode] = useState("cheat");
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[34px] font-semibold tracking-tight">All questions</h1>
            <p className="mt-1 text-[17px] text-fg-2">{mode === "cheat" ? "All 20 in five minutes. Read before bed and in the morning." : "Your progress per question."}</p>
          </div>
          <Segmented label="View" value={mode} onChange={setMode} options={[["cheat", "Cheat sheet"], ["progress", "Progress"]]} />
        </div>

        {mode === "cheat" ? (
          <>
            <ol className="mt-6 divide-y divide-line">{items.exam.map((i, k) => <CheatRow key={i.id} item={i} n={k + 1} state={state} />)}</ol>
            <h2 className="mt-14 text-[22px] font-semibold tracking-tight">Red terms <span className="font-normal text-fg-3">· bonus</span></h2>
            <ol className="mt-2 divide-y divide-line">
              {items.bonus.map((i, k) => <CheatRow key={i.id} item={i} n={k + 1} state={state} title={i.keywords.join(", ")} />)}
            </ol>
          </>
        ) : (
          <>
            <ul className="mt-8 divide-y divide-line">{items.exam.map((i) => <ProgressRow key={i.id} item={i} state={state} openItem={openItem} />)}</ul>
            <h2 className="mt-16 text-[22px] font-semibold tracking-tight">Red terms bonus <span className="font-normal text-fg-3 tabular">{items.bonus.length}</span></h2>
            <p className="mt-1 text-[15px] text-fg-2">Come automatically after the 20 questions.</p>
            <ul className="mt-6 divide-y divide-line">{items.bonus.map((i) => <ProgressRow key={i.id} item={i} state={state} openItem={openItem} />)}</ul>
          </>
        )}
      </div>
    </div>
  );
}
