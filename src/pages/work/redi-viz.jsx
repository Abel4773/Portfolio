/* ---------- Squarified treemap (Bruls et al.), enough for a handful of items ---------- */

function worst(row, w) {
  const s = row.reduce((a, b) => a + b.area, 0);
  const max = Math.max(...row.map((r) => r.area));
  const min = Math.min(...row.map((r) => r.area));
  return Math.max((w * w * max) / (s * s), (s * s) / (w * w * min));
}

export function squarify(items, x, y, w, h) {
  const total = items.reduce((a, b) => a + b.value, 0);
  if (!total) return [];
  const scale = (w * h) / total;
  const queue = items.filter((d) => d.value > 0).map((d) => ({ ...d, area: d.value * scale }));
  queue.sort((a, b) => b.area - a.area);
  const out = [];
  let rect = { x, y, w, h };
  while (queue.length) {
    const side = Math.min(rect.w, rect.h);
    const row = [queue.shift()];
    while (queue.length && worst([...row, queue[0]], side) <= worst(row, side)) row.push(queue.shift());
    const sum = row.reduce((a, b) => a + b.area, 0);
    if (rect.w >= rect.h) {
      const cw = sum / rect.h;
      let cy = rect.y;
      row.forEach((r) => {
        const ch = r.area / cw;
        out.push({ ...r, x: rect.x, y: cy, w: cw, h: ch });
        cy += ch;
      });
      rect = { x: rect.x + cw, y: rect.y, w: rect.w - cw, h: rect.h };
    } else {
      const ch = sum / rect.w;
      let cx = rect.x;
      row.forEach((r) => {
        const cw = r.area / ch;
        out.push({ ...r, x: cx, y: rect.y, w: cw, h: ch });
        cx += cw;
      });
      rect = { x: rect.x, y: rect.y + ch, w: rect.w, h: rect.h - ch };
    }
  }
  return out;
}

/* ---------- A phone, filled with a treemap ---------- */

export function PhoneMap({ items, title, empty, width = 260, big = false, label }) {
  const W = width;
  const H = width * 1.9;
  const pad = W * 0.06;
  const sx = pad;
  const sy = pad * 2.4;
  const sw = W - pad * 2;
  const sh = H - pad * 4.2;
  const cells = squarify(items, sx, sy, sw, sh);
  return (
    <figure className={`phone ${big ? 'phone--big' : ''}`}>
      <svg viewBox={`-6 -6 ${W + 12} ${H + 12}`} role="img" aria-label={label}>
        <rect width={W} height={H} rx={W * 0.14} className="phone__body" />
        <rect x={W / 2 - W * 0.12} y={pad * 0.9} width={W * 0.24} height={pad * 0.55} rx={pad * 0.27} className="phone__notch" />
        <rect x={sx} y={sy} width={sw} height={sh} rx="6" className="phone__screen" />
        {cells.length === 0 && (
          <text x={W / 2} y={sy + sh / 2} textAnchor="middle" className="phone__empty">
            {empty}
          </text>
        )}
        {cells.map((c) => {
          const fit = c.w > 54 && c.h > 40;
          const fs = Math.max(11, Math.min(big ? 44 : 30, Math.sqrt(c.w * c.h) / 3.2));
          return (
            <g key={c.key} className={`phone__cell phone__cell--${c.tone}`}>
              <rect x={c.x + 2} y={c.y + 2} width={Math.max(0, c.w - 4)} height={Math.max(0, c.h - 4)} rx="4" />
              {fit && (
                <>
                  <text x={c.x + 10} y={c.y + 10 + fs} className="phone__num" style={{ fontSize: fs }}>
                    {c.display}
                  </text>
                  {c.h > fs + 34 && (
                    <foreignObject x={c.x + 8} y={c.y + 16 + fs} width={Math.max(0, c.w - 16)} height={Math.max(0, c.h - fs - 22)}>
                      <p className="phone__lbl">{c.name}</p>
                    </foreignObject>
                  )}
                </>
              )}
            </g>
          );
        })}
        <rect x={W / 2 - W * 0.16} y={H - pad * 1.2} width={W * 0.32} height={pad * 0.3} rx={pad * 0.15} className="phone__notch" />
      </svg>
      {title && <figcaption>{title}</figcaption>}
    </figure>
  );
}

/* ---------- Annotated tower: who should get the data ---------- */

export function RecipientTower({ recipients, sel, onSel }) {
  const W = 780;
  const bw = 210;
  const d = 26;
  const x0 = (W - bw) / 2 - d / 2;
  const gap = 12;
  let y = 64;
  const blocks = recipients.map((r, i) => {
    const h = 10 + r.avg * 1.25;
    const b = { r, i, y, h };
    y += h + gap;
    return b;
  });
  const H = y + 10;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="tower" role="radiogroup" aria-label="Recipients, stacked by average support">
      {/* the rider, standing on top */}
      <g transform={`translate(${x0 + bw / 2} ${64})`} className="tower__person" aria-hidden="true">
        <circle cx="0" cy="-38" r="5" />
        <path d="M-5,-32 h10 l2,18 h-4 l-1,14 h-4 l-1,-14 h-4 z" />
      </g>
      {blocks.map(({ r, i, y: by, h }) => {
        const left = i % 2 === 1;
        const ty = by + Math.min(h / 2, 26);
        const on = i === sel;
        return (
          <g
            key={r.name}
            className={`tower__block ${on ? 'is-sel' : ''}`}
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            aria-label={`${r.name}: average support ${r.avg} of 99`}
            onClick={() => onSel(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                e.preventDefault();
                onSel((i + 1) % recipients.length);
              }
              if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                e.preventDefault();
                onSel((i - 1 + recipients.length) % recipients.length);
              }
            }}
          >
            <polygon points={`${x0},${by} ${x0 + bw},${by} ${x0 + bw + d},${by - d * 0.5} ${x0 + d},${by - d * 0.5}`} className="tower__top" />
            <polygon points={`${x0 + bw},${by} ${x0 + bw + d},${by - d * 0.5} ${x0 + bw + d},${by + h - d * 0.5} ${x0 + bw},${by + h}`} className="tower__side" />
            <rect x={x0} y={by} width={bw} height={h} className="tower__front" />
            <polyline
              points={left ? `${x0},${ty} ${x0 - 40},${ty} ${x0 - 40},${ty + 0.01}` : `${x0 + bw + d},${ty} ${x0 + bw + d + 40},${ty}`}
              className="tower__leader"
            />
            <text x={left ? x0 - 48 : x0 + bw + d + 48} y={ty - 4} textAnchor={left ? 'end' : 'start'} className="tower__num">
              {r.avg}
            </text>
            <text x={left ? x0 - 48 : x0 + bw + d + 48} y={ty + 16} textAnchor={left ? 'end' : 'start'} className="tower__name">
              {r.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
