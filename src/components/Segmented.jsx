/** Apple-style segmented control. options: [[value, label], ...] */
export default function Segmented({ value, onChange, options, label }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full bg-surface-2 p-1">
      {options.map(([v, text]) => (
        <button key={v} role="radio" aria-checked={value === v} onClick={() => onChange(v)}
          className={`min-h-9 rounded-full px-4 text-[13px] font-medium transition-colors duration-200 ${value === v ? "bg-surface-3 text-fg shadow-sm" : "text-fg-2 hover:text-fg"}`}>
          {text}
        </button>
      ))}
    </div>
  );
}
