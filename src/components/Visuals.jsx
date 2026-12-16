// Inline SVG library (dark mode) for visual question types (report §4.1): misleading
// charts, statistical patterns, Petri net structures, BPMN gateways and the flower model.
// Text and figure sit together next to the question (spatial contiguity, no split attention).

const FG = "#f5f5f7", FG2 = "#a1a1a6", ACC = "#0a84ff", BAR = "#30b0ff", OK = "#30d158", WARN = "#ff9f0a", BAD = "#ff453a";

function Frame({ w, h, title, caption, children }) {
  return (
    <figure className="my-4 rounded-2xl bg-surface p-4 ring-1 ring-line">
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ maxWidth: w }} role="img" aria-label={title} fontFamily="system-ui, sans-serif">
        {children}
      </svg>
      {caption && <figcaption className="mt-2 text-[13px] leading-relaxed text-fg-3">{caption}</figcaption>}
    </figure>
  );
}
const T = ({ x, y, children, size = 12, fill = FG2, anchor = "middle", weight }) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={weight}>{children}</text>
);

// ------------------------------------------------------------------ Petri net drawing (also used by the simulator)
let markerSeq = 0;
export function PetriSVG({ net, marking, enabled = [], onFire, width }) {
  const mid = `pn${++markerSeq}`;
  const [w, h] = net.size ?? [600, 220];
  const r = 18, hw = 16, hh = 16;
  const pos = (n) => net.places[n] ?? net.transitions[n];
  const edge = (cx, cy, dx, dy, isPlace) => {
    const len = Math.hypot(dx, dy) || 1;
    if (isPlace) return [cx + (dx / len) * r, cy + (dy / len) * r];
    const t = Math.min(dx ? hw / Math.abs(dx) : 1e9, dy ? hh / Math.abs(dy) : 1e9);
    return [cx + dx * t, cy + dy * t];
  };
  const arcs = [];
  for (const [t, def] of Object.entries(net.transitions)) {
    for (const p of def.in) arcs.push([p, t]);
    for (const p of def.out) arcs.push([t, p]);
  }
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={width ?? "100%"} style={{ maxWidth: w }} role="img" aria-label="Petri net" fontFamily="system-ui, sans-serif">
      <defs>
        <marker id={mid} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={FG2} />
        </marker>
      </defs>
      {arcs.map(([s, d], i) => {
        const a = pos(s), b = pos(d);
        const [x1, y1] = edge(a.x, a.y, b.x - a.x, b.y - a.y, !!net.places[s]);
        const [x2, y2] = edge(b.x, b.y, a.x - b.x, a.y - b.y, !!net.places[d]);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={FG2} strokeWidth="1.6" markerEnd={`url(#${mid})`} />;
      })}
      {Object.entries(net.places).map(([p, { x, y, label }]) => {
        const n = marking?.[p] ?? 0;
        return (
          <g key={p}>
            <circle cx={x} cy={y} r={r} fill="#111113" stroke={FG} strokeWidth="1.8" />
            {n === 1 && <circle cx={x} cy={y} r="5.5" fill={FG} />}
            {n === 2 && <><circle cx={x - 6} cy={y} r="4.5" fill={FG} /><circle cx={x + 6} cy={y} r="4.5" fill={FG} /></>}
            {n > 2 && <T x={x} y={y + 5} size={14} fill={FG} weight="700">{n}</T>}
            <T x={x} y={y + r + 15}>{label ?? p}</T>
          </g>
        );
      })}
      {Object.entries(net.transitions).map(([t, { x, y, label }]) => {
        const on = enabled.includes(t);
        return (
          <g key={t} onClick={on && onFire ? () => onFire(t) : undefined} style={{ cursor: on && onFire ? "pointer" : "default" }}
            role={onFire ? "button" : undefined} aria-label={onFire ? `Transitie ${label ?? t}${on ? " (enabled)" : ""}` : undefined}>
            <rect x={x - hw} y={y - hh} width={hw * 2} height={hh * 2} rx="3"
              fill={on ? "rgba(48,209,88,0.22)" : "rgba(10,132,255,0.16)"} stroke={on ? OK : ACC} strokeWidth={on ? 2.4 : 1.8} />
            <T x={x} y={y + 4.5} size={label && label.length > 2 ? 9.5 : 13} fill={FG} weight="600">{label ?? t}</T>
          </g>
        );
      })}
    </svg>
  );
}

const net = (places, transitions, size, initial = {}) => ({ places, transitions, size, initial });
const STRUCTURES = {
  "net-sequence": { title: "Causaliteit (sequentie)", caption: "B kan pas na A: de place ertussen is de causale relatie.",
    net: net({ p1: { x: 30, y: 50 }, p2: { x: 190, y: 50 }, p3: { x: 350, y: 50 } }, { A: { x: 110, y: 50, in: ["p1"], out: ["p2"] }, B: { x: 270, y: 50, in: ["p2"], out: ["p3"] } }, [390, 100], { p1: 1 }) },
  "net-iteration": { title: "Iteratie (lus)", caption: "Na A kan B de lus terug nemen (0 of meer keer), of gaat C verder: XOR-split en XOR-join in één.",
    net: net({ p1: { x: 30, y: 70 }, p2: { x: 190, y: 70 }, p3: { x: 350, y: 70 } }, { A: { x: 110, y: 70, in: ["p1"], out: ["p2"] }, B: { x: 190, y: 150, in: ["p2"], out: ["p1"] }, C: { x: 270, y: 70, in: ["p2"], out: ["p3"] } }, [390, 190], { p1: 1 }) },
  "net-and": { title: "AND-split en AND-join", caption: "A geeft beide takken een token (parallel); D wacht op B én C.",
    net: net({ p0: { x: 30, y: 80 }, p1: { x: 170, y: 35 }, p2: { x: 170, y: 125 }, p3: { x: 370, y: 35 }, p4: { x: 370, y: 125 }, p5: { x: 530, y: 80 } },
      { A: { x: 100, y: 80, in: ["p0"], out: ["p1", "p2"] }, B: { x: 270, y: 35, in: ["p1"], out: ["p3"] }, C: { x: 270, y: 125, in: ["p2"], out: ["p4"] }, D: { x: 450, y: 80, in: ["p3", "p4"], out: ["p5"] } }, [570, 170], { p0: 1 }) },
  "net-xor": { title: "XOR-split en XOR-join", caption: "B en C concurreren om het ene token in p1: er vuurt er maar één (BPMN: ×-gateway).",
    net: net({ p0: { x: 30, y: 80 }, p1: { x: 170, y: 80 }, p2: { x: 370, y: 80 }, p3: { x: 530, y: 80 } },
      { A: { x: 100, y: 80, in: ["p0"], out: ["p1"] }, B: { x: 270, y: 35, in: ["p1"], out: ["p2"] }, C: { x: 270, y: 125, in: ["p1"], out: ["p2"] }, D: { x: 450, y: 80, in: ["p2"], out: ["p3"] } }, [570, 170], { p0: 1 }) },
  "net-mutex": { title: "Mutual exclusion", caption: "De gedeelde place 'mutex' met één token laat maar één proces tegelijk in 'critical'.",
    net: net({ idle1: { x: 40, y: 40, label: "idle₁" }, crit1: { x: 40, y: 160, label: "critical₁" }, mutex: { x: 220, y: 100, label: "mutex" }, idle2: { x: 400, y: 40, label: "idle₂" }, crit2: { x: 400, y: 160, label: "critical₂" } },
      { e1: { x: 130, y: 70, label: "enter", in: ["idle1", "mutex"], out: ["crit1"] }, l1: { x: 130, y: 140, label: "leave", in: ["crit1"], out: ["idle1", "mutex"] },
        e2: { x: 310, y: 70, label: "enter", in: ["idle2", "mutex"], out: ["crit2"] }, l2: { x: 310, y: 140, label: "leave", in: ["crit2"], out: ["idle2", "mutex"] } }, [440, 210], { idle1: 1, idle2: 1, mutex: 1 }) },
};

function Flower() {
  const acts = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const cx = 230, cy = 120;
  return (
    <Frame w={460} h={250} title="Flower model" caption="Flower model: elke activiteit kan altijd, in elke volgorde. Fitness = 1, maar precision is slecht (underfitting).">
      <defs><marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill={FG2} /></marker></defs>
      <circle cx={cx} cy={cy} r="18" fill="#111113" stroke={FG} strokeWidth="1.8" />
      {acts.map((a, i) => {
        const ang = (i / acts.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(ang) * 95, y = cy + Math.sin(ang) * 95;
        const ox = Math.cos(ang), oy = Math.sin(ang), px = -oy * 6, py = ox * 6;
        return (
          <g key={a}>
            <line x1={cx + ox * 20 + px} y1={cy + oy * 20 + py} x2={x - ox * 18 + px} y2={y - oy * 18 + py} stroke={FG2} markerEnd="url(#fl)" />
            <line x1={x - ox * 18 - px} y1={y - oy * 18 - py} x2={cx + ox * 20 - px} y2={cy + oy * 20 - py} stroke={FG2} markerEnd="url(#fl)" />
            <rect x={x - 15} y={y - 15} width="30" height="30" rx="3" fill="rgba(10,132,255,0.16)" stroke={ACC} strokeWidth="1.6" />
            <T x={x} y={y + 5} size={13} fill={FG} weight="600">{a}</T>
          </g>
        );
      })}
    </Frame>
  );
}

function Diamond({ x, y, sym }) {
  return (
    <g>
      <rect x={x - 17} y={y - 17} width="34" height="34" transform={`rotate(45 ${x} ${y})`} fill="#111113" stroke={FG} strokeWidth="1.8" />
      {sym === "+" && <><line x1={x - 9} y1={y} x2={x + 9} y2={y} stroke={FG} strokeWidth="3" /><line x1={x} y1={y - 9} x2={x} y2={y + 9} stroke={FG} strokeWidth="3" /></>}
      {sym === "x" && <><line x1={x - 7} y1={y - 7} x2={x + 7} y2={y + 7} stroke={FG} strokeWidth="3" /><line x1={x + 7} y1={y - 7} x2={x - 7} y2={y + 7} stroke={FG} strokeWidth="3" /></>}
      {sym === "o" && <circle cx={x} cy={y} r="9" fill="none" stroke={FG} strokeWidth="2.6" />}
    </g>
  );
}

function BpmnGateways() {
  return (
    <Frame w={520} h={130} title="BPMN gateways" caption="+ = parallel (AND: alle takken) · × = exclusive (XOR: precies één) · O = inclusive (OR: één of meer). Afgeronde rechthoek = activiteit, dunne cirkel = start, dikke cirkel = einde.">
      <Diamond x={60} y={50} sym="+" /><T x={60} y={100}>AND (+)</T>
      <Diamond x={170} y={50} sym="x" /><T x={170} y={100}>XOR (×)</T>
      <Diamond x={280} y={50} sym="o" /><T x={280} y={100}>OR (O)</T>
      <rect x={340} y={28} width="80" height="44" rx="10" fill="#111113" stroke={FG} strokeWidth="1.6" /><T x={380} y={100}>activiteit</T>
      <circle cx={455} cy={50} r="14" fill="none" stroke={FG} strokeWidth="1.5" /><circle cx={495} cy={50} r="14" fill="none" stroke={FG} strokeWidth="4" />
      <T x={475} y={100}>start · einde</T>
    </Frame>
  );
}

function BpmnMarkers() {
  const box = (x, label, marker) => (
    <g key={label}>
      <rect x={x} y={20} width="110" height="56" rx="10" fill="#111113" stroke={FG} strokeWidth="1.6" />
      <T x={x + 55} y={44} size={12} fill={FG}>{label}</T>
      {marker}
      <T x={x + 55} y={100}>{label === "Process invoice" ? "subproces [+]" : label === "Obtain quote" ? "multiple instances |||" : "loop ↻"}</T>
    </g>
  );
  const plus = (x) => <g><rect x={x + 49} y={58} width="12" height="12" fill="none" stroke={FG} /><line x1={x + 52} y1={64} x2={x + 58} y2={64} stroke={FG} /><line x1={x + 55} y1={61} x2={x + 55} y2={67} stroke={FG} /></g>;
  return (
    <Frame w={420} h={120} title="BPMN activity markers" caption="[+] = ingeklapt subproces (uitklappen en hergebruiken) · ||| = multiple instances (bijv. voor elke leverancier) · ↻ = loop (herhalen tot een voorwaarde klopt).">
      {box(10, "Process invoice", plus(10))}
      {box(150, "Obtain quote", <g>{[0, 5, 10].map((d) => <line key={d} x1={150 + 50 + d} y1={58} x2={150 + 50 + d} y2={70} stroke={FG} strokeWidth="2" />)}</g>)}
      {box(290, "Finalise response", <path d="M 349 70 a 6 6 0 1 1 3 -1" fill="none" stroke={FG} strokeWidth="1.6" />)}
    </Frame>
  );
}

function Icons2D() {
  return (
    <Frame w={420} h={170} title="2D icons" caption="Waarde ×2: links eerlijk als staaf (alleen hoogte ×2), rechts als icoon dat in hoogte én breedte ×2 groeit, dus oppervlakte ×4.">
      <rect x={40} y={110} width="30" height="30" fill={BAR} /><rect x={90} y={80} width="30" height="60" fill={BAR} />
      <T x={80} y={160}>staaf: ×2</T>
      <rect x={210} y={110} width="30" height="30" fill={WARN} /><rect x={260} y={80} width="60" height="60" fill={WARN} />
      <T x={265} y={160}>icoon: oogt ×4</T>
    </Frame>
  );
}

function Pie3D() {
  const slices = [[0, 90, BAR], [90, 180, OK], [180, 270, WARN], [270, 360, BAD]];
  const pt = (cx, cy, rx, ry, a) => [cx + rx * Math.cos((a * Math.PI) / 180), cy + ry * Math.sin((a * Math.PI) / 180)];
  const sector = (cx, cy, rx, ry, a0, a1) => { const [x0, y0] = pt(cx, cy, rx, ry, a0), [x1, y1] = pt(cx, cy, rx, ry, a1); return `M${cx},${cy} L${x0},${y0} A${rx},${ry} 0 0 1 ${x1},${y1} Z`; };
  return (
    <Frame w={420} h={170} title="3D pie" caption="Vier keer precies 25%. In 3D lijkt de voorste punt groter: perspectief plus de zichtbare rand vervormen hoeken en oppervlaktes.">
      {slices.map(([a0, a1, c]) => <path key={a0} d={sector(95, 80, 60, 60, a0, a1)} fill={c} stroke="#000" />)}
      <T x={95} y={160}>2D: eerlijk</T>
      <path d="M250,95 L250,115 A70,30 0 0 0 390,115 L390,95 Z" fill={OK} opacity="0.7" />
      {slices.map(([a0, a1, c]) => <path key={a0} d={sector(320, 95, 70, 30, a0, a1)} fill={c} stroke="#000" />)}
      <T x={320} y={160}>3D: voorkant lijkt groter</T>
    </Frame>
  );
}

function Choropleth() {
  return (
    <Frame w={420} h={170} title="Choropleth area bias" caption="Het grote, dunbevolkte gebied (10% van de mensen) domineert de kaart; de kleine steden (90% van de mensen) zie je nauwelijks. Oppervlakte ≠ aantal mensen.">
      <rect x={20} y={20} width="300" height="120" fill={BAD} opacity="0.75" />
      <rect x={330} y={20} width="30" height="30" fill={ACC} /><rect x={330} y={60} width="22" height="22" fill={ACC} /><rect x={370} y={30} width="26" height="26" fill={ACC} />
      <T x={170} y={88} size={13} fill={FG}>landelijk: 10% van de bevolking</T>
      <T x={360} y={110} size={11}>steden: 90%</T>
    </Frame>
  );
}

function Simpson() {
  const g1 = [[40, 120], [60, 110], [80, 100], [100, 92]], g2 = [[180, 70], [200, 60], [220, 52], [240, 42]];
  return (
    <Frame w={300} h={170} title="Simpson's paradox" caption="Binnen elke groep stijgt de lijn, maar over beide groepen samen daalt hij: een confounder (groep) keert de trend om.">
      <line x1={30} y1={60} x2={260} y2={130} stroke={FG2} strokeDasharray="4 4" />
      {g1.map(([x, y]) => <circle key={x} cx={x} cy={y + 25} r="5" fill={BAR} />)}
      {g2.map(([x, y]) => <circle key={x} cx={x} cy={y + 25} r="5" fill={WARN} />)}
      <line x1={35} y1={150} x2={105} y2={112} stroke={BAR} strokeWidth="2" /><line x1={175} y1={100} x2={245} y2={62} stroke={WARN} strokeWidth="2" />
      <T x={150} y={20}>gestippeld: trend over alles samen</T>
    </Frame>
  );
}

function BoxViolin() {
  const pts = [...Array(18)].map((_, i) => [i % 2 ? 60 : 140, i]);
  return (
    <Frame w={440} h={200} title="Boxplot versus violin" caption="Dezelfde bimodale data: de boxplot laat één brede doos zien, de violin plot en de jitterpunten tonen de twee pieken en hoeveel waarnemingen er zijn.">
      <line x1={70} y1={30} x2={70} y2={170} stroke={FG2} /><rect x={50} y={60} width="40" height="80" fill="none" stroke={FG} strokeWidth="1.8" /><line x1={50} y1={100} x2={90} y2={100} stroke={FG} strokeWidth="2" />
      <T x={70} y={190}>boxplot</T>
      <path d="M220,30 C250,45 250,70 225,95 C250,120 250,150 220,170 C190,150 190,120 215,95 C190,70 190,45 220,30 Z" fill={ACC} opacity="0.35" stroke={ACC} />
      <T x={220} y={190}>violin plot</T>
      {pts.map(([y0, i]) => <circle key={i} cx={350 + ((i * 37) % 30) - 15} cy={y0 - 20 + ((i * 13) % 30) + (y0 > 100 ? 10 : 0)} r="3.5" fill={OK} />)}
      <T x={350} y={190}>jitter</T>
    </Frame>
  );
}

function Bubbles() {
  return (
    <Frame w={420} h={170} title="Bubble scaling" caption="Waarde ×2: schaal de oppervlakte (straal ×√2 ≈ 1.41, rechts), niet de straal (midden: oppervlakte ×4).">
      <circle cx={60} cy={85} r="25" fill={BAR} /><T x={60} y={150}>waarde 1</T>
      <circle cx={180} cy={85} r="50" fill={BAD} opacity="0.75" /><T x={180} y={150}>straal ×2 (fout)</T>
      <circle cx={330} cy={85} r="35.4" fill={OK} opacity="0.8" /><T x={330} y={150}>oppervlakte ×2 (goed)</T>
    </Frame>
  );
}

function DualAxis() {
  return (
    <Frame w={420} h={170} title="Dual y-axis" caption="Met twee vrij gekozen y-assen kun je twee ongerelateerde reeksen precies over elkaar leggen, zodat ze 'samen lijken te bewegen'.">
      <line x1={40} y1={20} x2={40} y2={140} stroke={BAR} /><line x1={380} y1={20} x2={380} y2={140} stroke={WARN} />
      <polyline points="40,120 120,100 200,80 280,60 380,35" fill="none" stroke={BAR} strokeWidth="2.5" />
      <polyline points="40,125 120,98 200,83 280,57 380,38" fill="none" stroke={WARN} strokeWidth="2.5" strokeDasharray="6 3" />
      <T x={40} y={160} fill={BAR}>as 1: 0–100</T><T x={380} y={160} fill={WARN}>as 2: 950–1000</T>
    </Frame>
  );
}

const SIMPLE = { "icons-2d": Icons2D, "pie-3d": Pie3D, "choropleth-bias": Choropleth, simpson: Simpson, "boxplot-violin": BoxViolin, bubbles: Bubbles,
  "dual-axis": DualAxis, "bpmn-gateways": BpmnGateways, "bpmn-markers": BpmnMarkers, "flower-model": Flower };

export function Visual({ name }) {
  if (STRUCTURES[name]) {
    const s = STRUCTURES[name];
    return (
      <figure className="my-4 rounded-2xl bg-surface p-4 ring-1 ring-line">
        <PetriSVG net={s.net} marking={s.net.initial} />
        <figcaption className="mt-2 text-[13px] leading-relaxed text-fg-3"><span className="font-medium text-fg-2">{s.title}.</span> {s.caption}</figcaption>
      </figure>
    );
  }
  const C = SIMPLE[name];
  return C ? <C /> : null;
}

export function Visuals({ names }) {
  if (!names?.length) return null;
  return <div>{names.map((n) => <Visual key={n} name={n} />)}</div>;
}

export const VISUAL_NAMES = [...Object.keys(STRUCTURES), ...Object.keys(SIMPLE)];
