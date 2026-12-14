import { marked } from "marked";
import DOMPurify from "dompurify";
import { Icon } from "./ui.jsx";

/** One line of inline markdown (**bold**, arrows), no paragraphs. */
export function Line({ text, className = "" }) {
  if (!text) return null;
  return <span className={className} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(marked.parseInline(text)) }} />;
}

export function Bullets({ items, className = "", marker = "dot" }) {
  if (!items?.length) return null;
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((t, i) => (
        <li key={i} className="flex gap-3 [&_strong]:font-semibold [&_strong]:text-white">
          {marker === "check"
            ? <Icon name="check" size={16} className="mt-1 text-ok" />
            : <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-fg-3" aria-hidden="true" />}
          <Line text={t} />
        </li>
      ))}
    </ul>
  );
}

export function Mnemonic({ text, className = "" }) {
  if (!text) return null;
  return (
    <div className={`flex gap-3 rounded-2xl bg-warn/[0.08] px-4 py-3 ${className}`}>
      <Icon name="bulb" size={18} className="mt-0.5 text-warn" />
      <Line text={text} className="[&_strong]:font-semibold [&_strong]:text-warn" />
    </div>
  );
}

/** Learn card: what it is and why it matters → key points → a concrete example → mnemonic only if natural. */
export default function MiniCard({ card }) {
  if (!card) return null;
  return (
    <div className="space-y-8">
      <p className="text-[19px] leading-[1.6] text-fg [&_strong]:text-white"><Line text={card.summary} /></p>
      <section>
        <div className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3">Key points</div>
        <Bullets items={card.points} className="text-[17px] leading-relaxed text-fg-2" />
      </section>
      {card.example && (
        <div className="flex gap-3 rounded-2xl bg-surface p-4 text-[16px] leading-relaxed">
          <Icon name="sparkles" size={18} className="mt-1 text-accent" />
          <p><span className="font-medium text-fg">Example. </span><Line text={card.example} className="text-fg-2" /></p>
        </div>
      )}
      <Mnemonic text={card.mnemonic} className="text-[16px]" />
    </div>
  );
}
