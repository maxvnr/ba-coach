import { useMemo, useState } from "react";
import { Icon } from "../components/ui.jsx";
import { Bullets, Line } from "../components/MiniCard.jsx";
import Segmented from "../components/Segmented.jsx";

function highlight(context, terms) {
  if (!context) return null;
  const esc = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).filter(Boolean);
  if (!esc.length) return context;
  const parts = context.split(new RegExp(`(${esc.join("|")})`, "g"));
  return parts.map((p, i) => (terms.includes(p) ? <mark key={i} className="red">{p}</mark> : p));
}

export default function RedSlides({ data }) {
  const [q, setQ] = useState("");
  const [deck, setDeck] = useState("all");
  const [mode, setMode] = useState("cheat");
  // Bonus cards (red terms not in the 20 questions), keyed by deck + slide.
  const cards = useMemo(() => Object.fromEntries(data.bonus.filter((b) => b.card).map((b) => [`${b.deck_label}#${b.slide}`, b.card])), [data]);
  const decks = data.red_slides.map((d) => d.deck);

  const filtered = useMemo(() => {
    const needle = q.toLowerCase();
    return data.red_slides
      .filter((d) => deck === "all" || d.deck === deck)
      .map((d) => ({
        ...d,
        slides: d.slides.filter((s) => !needle || s.title.toLowerCase().includes(needle) || s.red.some((r) => (r.text + r.context).toLowerCase().includes(needle))),
      }))
      .filter((d) => d.slides.length);
  }, [data, q, deck]);

  const total = filtered.reduce((a, d) => a + d.slides.reduce((b, s) => b + s.red.length, 0), 0);

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[34px] font-semibold tracking-tight">Red slides</h1>
            <p className="mt-1 text-[17px] text-fg-2">Red = official exam material.</p>
          </div>
          <Segmented label="View" value={mode} onChange={setMode} options={[["cheat", "Cheat sheet"], ["full", "With context"]]} />
        </div>
        <div className="sticky top-0 z-10 -mx-6 mt-6 flex flex-wrap items-center gap-3 bg-bg/80 px-6 py-3 backdrop-blur-xl">
          <div className="flex min-h-11 flex-1 items-center gap-2 rounded-full bg-surface-2 px-4 ring-1 ring-line focus-within:ring-2 focus-within:ring-accent">
            <Icon name="search" size={16} className="text-fg-3" />
            <label htmlFor="red-search" className="sr-only">Search red text</label>
            <input id="red-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search"
              className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-fg-3 focus-visible:outline-none" />
          </div>
          <label htmlFor="red-deck" className="sr-only">Slide deck</label>
          <select id="red-deck" value={deck} onChange={(e) => setDeck(e.target.value)} className="min-h-11 rounded-full bg-surface-2 px-4 text-[14px] text-fg ring-1 ring-line">
            <option value="all">All decks</option>
            {decks.map((d) => <option key={d}>{d}</option>)}
          </select>
          <span className="text-[13px] text-fg-3"><span className="tabular">{total}</span> fragments</span>
        </div>
        {filtered.map((d) => (
          <section key={d.deck} className="mt-10">
            <h2 className="mb-4 text-[22px] font-semibold tracking-tight">{d.deck}</h2>
            <ul className="divide-y divide-line">
              {d.slides.map((s) => {
                const terms = s.red.map((r) => r.text);
                const card = cards[`${d.deck}#${s.slide}`];
                if (mode === "cheat") {
                  const words = s.red.filter((r) => !/^https?:/.test(r.text) && !/^(big data )?video$|^summary$/i.test(r.text));
                  if (!words.length) return null;
                  return (
                    <li key={s.slide} className="flex gap-5 py-3">
                      <span className="w-8 shrink-0 pt-1 text-right text-[13px] text-fg-3 tabular">{s.slide}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap gap-1.5">
                          {words.map((r, i) => <span key={i} className="rounded-lg bg-bad/12 px-2.5 py-1 text-[14px] font-medium text-red-term">{r.text}</span>)}
                        </div>
                        {card && (
                          <div className="mt-2.5 space-y-2">
                            <Bullets items={card.cheat} className="text-[15px] leading-snug text-fg" />
                            {card.mnemonic && <p className="text-[13px] text-warn [&_strong]:font-semibold"><Line text={card.mnemonic} /></p>}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                }
                return (
                  <li key={s.slide} className="flex gap-5 py-4">
                    <span className="w-8 shrink-0 pt-0.5 text-right text-[13px] text-fg-3 tabular">{s.slide}</span>
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 truncate text-[13px] text-fg-3">{s.title}</div>
                      <div className="flex flex-wrap gap-1.5">
                        {s.red.map((r, i) =>
                          /^https?:/.test(r.text)
                            ? <a key={i} href={r.text} target="_blank" rel="noreferrer" className="inline-flex min-h-7 items-center gap-1 text-[13px] text-accent hover:underline"><Icon name="play" size={13} />Video</a>
                            : <span key={i} className="rounded-lg bg-bad/12 px-2.5 py-1 text-[14px] font-medium text-red-term">{r.text}</span>
                        )}
                      </div>
                      {s.red.some((r) => r.context) && (
                        <div className="mt-2 space-y-1 text-[14px] leading-relaxed text-fg-2">
                          {[...new Set(s.red.map((r) => r.context).filter(Boolean))].map((c, i) => <p key={i}>{highlight(c, terms)}</p>)}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
