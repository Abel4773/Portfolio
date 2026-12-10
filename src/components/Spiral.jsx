import { useMemo } from 'react';

// A two-arm Archimedean spiral drawn once as a filled SVG band.
// Rotating it gives the classic "pulled inward" hypnotic illusion.
function spiralPath(turns = 9, radius = 1000, steps = 18) {
  const thetaMax = turns * Math.PI * 2;
  const b = radius / thetaMax;
  const n = Math.ceil(turns * steps * 4);
  const pt = (t, off) => {
    const r = b * (t + off);
    return [Math.cos(t) * r, Math.sin(t) * r];
  };
  const outer = [];
  const inner = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * thetaMax;
    outer.push(pt(t, Math.PI));
    inner.push(pt(t, 0));
  }
  const f = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  return `M${outer.map(f).join('L')}L${inner.reverse().map(f).join('L')}Z`;
}

export default function Spiral({ className = '', a = 'var(--trance)', b = 'var(--indigo)', turns = 9, style, ...rest }) {
  const d = useMemo(() => spiralPath(turns), [turns]);
  return (
    <svg className={className} viewBox="-1000 -1000 2000 2000" aria-hidden="true" focusable="false" style={style} {...rest}>
      <circle r="1000" fill={b} />
      <path d={d} fill={a} />
    </svg>
  );
}

// A small static spiral used as each project's mark and in the site bar.
export function SpiralMark({ a = 'var(--trance)', b = 'var(--lilac)', turns = 4, className = '' }) {
  const d = useMemo(() => spiralPath(turns), [turns]);
  return (
    <svg className={className} viewBox="-1000 -1000 2000 2000" aria-hidden="true" focusable="false">
      <circle r="1000" fill={b} />
      <path d={d} fill={a} />
    </svg>
  );
}
