"""SVG figures for the question bank. Colours work on the app's dark background."""
import math

FG = "#f5f5f7"
FG2 = "#a1a1a6"
ACCENT = "#0a84ff"
BAR = "#30b0ff"


def _svg(w, h, body, label):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" '
            f'style="max-width:{w}px" role="img" aria-label="{label}" font-family="system-ui, sans-serif">{body}</svg>')


def bar_chart_total():
    """Wooclap Q2: yearly bars plus a TOTAL bar on the same axis, no y-axis labels."""
    vals = [("YEAR 1", 120), ("YEAR 2", 100), ("YEAR 3", 60), ("YEAR 4", 35), ("YEAR 5", 10), ("TOTAL", 325)]
    w, h, base, top = 560, 300, 250, 20
    scale = (base - top) / 350
    parts = []
    for i in range(7):
        y = base - i * 50 * scale
        parts.append(f'<line x1="10" x2="550" y1="{y:.1f}" y2="{y:.1f}" stroke="{FG2}" stroke-dasharray="2 4" stroke-width="1"/>')
    bw = 62
    for i, (lab, v) in enumerate(vals):
        x = 22 + i * 90
        bh = v * scale
        parts.append(f'<rect x="{x}" y="{base - bh:.1f}" width="{bw}" height="{bh:.1f}" fill="{BAR}"/>')
        inside = bh >= 24  # short bars get their label above the bar
        ty = base - bh + 18 if inside else base - bh - 6
        parts.append(f'<text x="{x + bw / 2}" y="{ty:.1f}" text-anchor="middle" font-size="14" font-weight="700" fill="{"#111" if inside else FG}">${v}m</text>')
        parts.append(f'<text x="{x + bw / 2}" y="{base + 24}" text-anchor="middle" font-size="13" font-weight="700" fill="{FG}">{lab}</text>')
    parts.append(f'<line x1="10" x2="550" y1="{base}" y2="{base}" stroke="{FG2}" stroke-width="1.5"/>')
    return _svg(w, h, "".join(parts), "Bar chart with Year 1 to Year 5 and a much taller TOTAL bar, no y-axis labels")


ANSCOMBE = {
    "I": ([10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5], [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]),
    "II": ([10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5], [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]),
    "III": ([10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5], [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]),
    "IV": ([8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89]),
}


def anscombe():
    pw, ph, pad = 250, 170, 24
    parts = []
    for k, (name, (xs, ys)) in enumerate(ANSCOMBE.items()):
        ox, oy = (k % 2) * (pw + 20), (k // 2) * (ph + 20)
        sx = lambda x: ox + pad + (x - 2) / 18 * (pw - 2 * pad)
        sy = lambda y: oy + ph - pad - (y - 2) / 12 * (ph - 2 * pad)
        parts.append(f'<rect x="{ox}" y="{oy}" width="{pw}" height="{ph}" fill="none" stroke="{FG2}" stroke-opacity="0.4" rx="8"/>')
        parts.append(f'<text x="{ox + 10}" y="{oy + 18}" font-size="13" fill="{FG2}">{name}</text>')
        parts.append(f'<line x1="{sx(3):.1f}" y1="{sy(4.5):.1f}" x2="{sx(19.5):.1f}" y2="{sy(12.75):.1f}" stroke="{ACCENT}" stroke-width="1.5"/>')
        for x, y in zip(xs, ys):
            parts.append(f'<circle cx="{sx(x):.1f}" cy="{sy(y):.1f}" r="3.5" fill="#ff9f0a"/>')
    return _svg(2 * pw + 20, 2 * ph + 20, "".join(parts),
                "Four scatter plots with very different point patterns but the same regression line y = 3 + 0.5x")


def illustrative_bars():
    """Wooclap Q20: bars without axis or numbers."""
    rows = [("No data", 40), ("Some data", 150), ("Most data", 260), ("All data", 330)]
    parts = [f'<text x="10" y="24" font-size="16" font-weight="600" fill="{FG}">We use data to inform decision-making</text>']
    for i, (lab, wv) in enumerate(rows):
        y = 50 + i * 42
        parts.append(f'<text x="10" y="{y + 20}" font-size="13" fill="{FG2}">{lab}</text>')
        parts.append(f'<rect x="100" y="{y}" width="{wv}" height="28" rx="4" fill="{BAR}"/>')
    return _svg(460, 220, "".join(parts), "Four horizontal bars labelled No data, Some data, Most data, All data, with no axis or numbers")


def truncated_axis():
    parts = []
    base, top = 230, 30
    lo, hi = 33, 36.5
    sy = lambda v: base - (v - lo) / (hi - lo) * (base - top)
    for v in (33, 34, 35, 36):
        parts.append(f'<line x1="60" x2="340" y1="{sy(v):.1f}" y2="{sy(v):.1f}" stroke="{FG2}" stroke-opacity="0.35"/>')
        parts.append(f'<text x="50" y="{sy(v) + 4:.1f}" text-anchor="end" font-size="12" fill="{FG2}">{v}</text>')
    for x, lab, v in ((100, "Store A", 34), (220, "Store B", 36)):
        parts.append(f'<rect x="{x}" y="{sy(v):.1f}" width="80" height="{base - sy(v):.1f}" fill="{BAR}"/>')
        parts.append(f'<text x="{x + 40}" y="{base + 20}" text-anchor="middle" font-size="13" fill="{FG}">{lab}</text>')
    parts.append(f'<line x1="60" x2="340" y1="{base}" y2="{base}" stroke="{FG2}"/>')
    parts.append(f'<text x="200" y="20" text-anchor="middle" font-size="13" fill="{FG}">Customer satisfaction score</text>')
    return _svg(360, 260, "".join(parts), "Bar chart: Store A 34 and Store B 36, y-axis starting at 33")


_pid = [0]


def petri(w, h, places, transitions, arcs, label):
    """places: {name: (x, y, tokens)}; transitions: {name: (x, y)}; arcs: [(src, dst)]."""
    _pid[0] += 1
    mid = f"arr{_pid[0]}"
    r, hw, hh = 17, 17, 17
    parts = [f'<defs><marker id="{mid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
             f'<path d="M0 0 L10 5 L0 10 z" fill="{FG2}"/></marker></defs>']

    def edge(cx, cy, dx, dy, is_place):
        n = math.hypot(dx, dy)
        if is_place:
            return cx + dx / n * r, cy + dy / n * r
        t = min(hw / abs(dx) if dx else 1e9, hh / abs(dy) if dy else 1e9)
        return cx + dx * t, cy + dy * t

    for s, d in arcs:
        sp, dp = s in places, d in places
        sx, sy = (places[s] if sp else transitions[s])[:2]
        tx, ty = (places[d] if dp else transitions[d])[:2]
        x1, y1 = edge(sx, sy, tx - sx, ty - sy, sp)
        x2, y2 = edge(tx, ty, sx - tx, sy - ty, dp)
        parts.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{FG2}" stroke-width="1.6" marker-end="url(#{mid})"/>')
    for name, (x, y, tok) in places.items():
        parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{FG}" stroke-width="1.8"/>')
        if tok == 1:
            parts.append(f'<circle cx="{x}" cy="{y}" r="5" fill="{FG}"/>')
        elif tok == 2:
            parts.append(f'<circle cx="{x - 6}" cy="{y}" r="4.5" fill="{FG}"/><circle cx="{x + 6}" cy="{y}" r="4.5" fill="{FG}"/>')
        elif tok > 2:
            parts.append(f'<text x="{x}" y="{y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="{FG}">{tok}</text>')
        parts.append(f'<text x="{x}" y="{y + r + 15}" text-anchor="middle" font-size="12" fill="{FG2}">{name}</text>')
    for name, (x, y) in transitions.items():
        parts.append(f'<rect x="{x - hw}" y="{y - hh}" width="{2 * hw}" height="{2 * hh}" rx="3" fill="rgba(10,132,255,0.18)" stroke="{ACCENT}" stroke-width="1.8"/>')
        parts.append(f'<text x="{x}" y="{y + 5}" text-anchor="middle" font-size="13" font-weight="600" fill="{FG}">{name}</text>')
    return _svg(w, h, "".join(parts), label)
