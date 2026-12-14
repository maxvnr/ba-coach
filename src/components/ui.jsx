import { marked } from "marked";
import DOMPurify from "dompurify";
import { useEffect, useId, useRef, useState } from "react";

export function Md({ text, className = "" }) {
  if (!text) return null;
  const html = DOMPurify.sanitize(marked.parse(text, { breaks: false }));
  return <div className={`md ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/* Lucide-style line icons (24px grid, 1.75 stroke). Decorative by default. */
const PATHS = {
  mic: <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v5" /></>,
  stop: <rect x="6" y="6" width="12" height="12" rx="2" />,
  bulb: <><path d="M9 18h6M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" /></>,
  check: <path d="M20 6 9 17l-5-5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 18l-6-6 6-6" />,
  play: <path d="M7 4v16l13-8Z" />,
  sparkles: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" />,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  send: <path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  panel: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M15 4v16" /></>,
  dot: <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />,
};

export function Icon({ name, size = 18, className = "", label }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
      strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}
      aria-hidden={label ? undefined : true} role={label ? "img" : undefined} aria-label={label}>
      {PATHS[name]}
    </svg>
  );
}

const CHIP = {
  neutral: "bg-surface-2 text-fg-2",
  red: "bg-bad/12 text-red-term",
  green: "bg-ok/12 text-ok",
  amber: "bg-warn/12 text-warn",
  blue: "bg-accent/14 text-accent",
};

export function Chip({ children, tone = "neutral" }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[13px] leading-5 ${CHIP[tone]}`}>{children}</span>;
}

const BTN = {
  primary: "bg-accent-btn text-white hover:bg-[#0077ed] active:bg-[#006edb] font-medium",
  secondary: "bg-surface-2 text-fg hover:bg-surface-3",
  ghost: "text-accent hover:bg-accent/10",
  subtle: "text-fg-2 hover:text-fg hover:bg-surface-2",
  danger: "text-bad hover:bg-bad/10",
};

export function Btn({ children, onClick, variant = "primary", disabled, className = "", title, icon, type = "button" }) {
  return (
    <button type={type} title={title} disabled={disabled} onClick={onClick}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[15px] transition-colors duration-200 disabled:opacity-45 ${BTN[variant]} ${className}`}>
      {icon && <Icon name={icon} size={17} />}
      {children}
    </button>
  );
}

export function Kbd({ children }) {
  return <kbd className="rounded-md border border-line-strong px-1.5 py-0.5 font-sans text-[11px] text-fg-3">{children}</kbd>;
}

export function Card({ children, className = "", tone }) {
  const t = { blue: "bg-accent/[0.07] ring-1 ring-accent/20", red: "bg-bad/[0.07] ring-1 ring-bad/20", green: "bg-ok/[0.07] ring-1 ring-ok/20", amber: "bg-warn/[0.07] ring-1 ring-warn/20" }[tone]
    ?? "bg-surface ring-1 ring-line";
  return <div className={`rounded-[var(--radius-card)] p-6 ${t} ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }) {
  return <div className={`mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-fg-3 ${className}`}>{children}</div>;
}

export function Collapse({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="rounded-2xl ring-1 ring-line">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id}
        className="flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl px-5 py-3 text-left text-[15px] text-fg-2 transition-colors hover:text-fg">
        <span>{title}</span>
        <Icon name="chevron" size={16} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div id={id} className="px-5 pb-5">{children}</div>}
    </div>
  );
}

/** Web Speech API dictation; appends final transcripts via onText. */
export function SpeechButton({ onText }) {
  const [on, setOn] = useState(false);
  const [lang, setLang] = useState("en-US");
  const rec = useRef(null);
  const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
  useEffect(() => () => rec.current?.stop(), []);
  if (!SR) return <span className="text-[13px] text-fg-3">Dictation not available in this browser</span>;
  const toggle = () => {
    if (on) { rec.current?.stop(); return; }
    const r = new SR();
    r.lang = lang; r.continuous = true; r.interimResults = false;
    r.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) onText(e.results[i][0].transcript.trim());
    };
    r.onend = () => setOn(false);
    r.onerror = () => setOn(false);
    rec.current = r; r.start(); setOn(true);
  };
  return (
    <div className="flex items-center gap-1">
      <button onClick={toggle} aria-pressed={on}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[15px] transition-colors ${on ? "bg-bad text-white" : "bg-surface-2 text-fg hover:bg-surface-3"}`}>
        <Icon name={on ? "stop" : "mic"} size={17} />
        {on ? "Stop" : "Dictate"}
      </button>
      <button onClick={() => setLang(lang === "en-US" ? "nl-NL" : "en-US")} disabled={on}
        className="min-h-11 min-w-11 rounded-full text-[12px] font-medium text-fg-3 hover:text-fg"
        aria-label={`Dictation language: ${lang === "en-US" ? "English" : "Dutch"}. Click to switch.`}>
        {lang === "en-US" ? "EN" : "NL"}
      </button>
    </div>
  );
}
