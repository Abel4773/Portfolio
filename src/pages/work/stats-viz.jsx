import { useMemo, useState } from 'react';
import data from '../../data/speechiness.json';

export function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- Layered ridgelines: one skewed variable, three sample sizes ---------- */

const BINS = 100;
const HI = 0.5;
const density = (values) => {
  const h = new Array(BINS).fill(0);
  for (const v of values) h[Math.min(BINS - 1, Math.max(0, Math.floor((v / HI) * BINS)))]++;
  const sm = h.map((_, i) => (h[i - 1] ?? 0) * 0.25 + h[i] * 0.5 + (h[i + 1] ?? 0) * 0.25);
  const max = Math.max(...sm);
  return sm.map((c) => c / max);
};
const sdOf = (a) => {
  const m = a.reduce((x, y) => x + y, 0) / a.length;
  return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1));
};

const SIZES = [10, 50, 200];
const LAYERS = [
  { key: 'raw', label: 'Single tracks', tone: 'charcoal' },
  { key: 10, label: 'Means, n = 10', tone: 'grey' },
  { key: 50, label: 'Means, n = 50', tone: 'sage' },
  { key: 200, label: 'Means, n = 200', tone: 'coral' },
];

export function Ridges() {
  const [seed, setSeed] = useState(1);
  const s = data.sample;
  const sets = useMemo(() => {
    const out = { raw: { d: density(s.filter((v) => v < HI)), sd: data.sd } };
    SIZES.forEach((n) => {
      const rnd = mulberry32(seed * 7919 + n);
      const means = [];
      for (let k = 0; k < 2000; k++) {
        let sum = 0;
        for (let j = 0; j < n; j++) sum += s[Math.floor(rnd() * s.length)];
        means.push(sum / n);
      }
      out[n] = { d: density(means), sd: sdOf(means) };
    });
    return out;
  }, [seed, s]);

  const W = 760;
  const RW = 520; // ridge width
  const RH = 130; // ridge height
  const DX = 46; // oblique step back
  const DY = -62;
  const X0 = 40;
  const Y0 = 420; // front baseline
  const base = (i) => ({ x: X0 + (LAYERS.length - 1 - i) * DX, y: Y0 + (LAYERS.length - 1 - i) * DY });
  const mx = (data.mean / HI) * RW;

  return (
    <figure className="ridges viz">
      <svg viewBox={`0 0 ${W} 470`} role="img" aria-label={`Four layered distributions of speechiness. Single tracks are heavily skewed; the means of samples of 10, 50 and 200 tracks pull into narrower bells, all centred on ${data.mean.toFixed(3)}.`}>
        {LAYERS.map((L, i) => {
          const { x, y } = base(i);
          const d = sets[L.key].d;
          const pts = d.map((v, k) => `${(x + ((k + 0.5) / BINS) * RW).toFixed(1)},${(y - v * RH).toFixed(1)}`);
          return (
            <g key={L.key} className={`ridge ridge--${L.tone}`}>
              <path d={`M${x},${y} L${pts.join(' L')} L${x + RW},${y} Z`} className="ridge__fill" />
              <line x1={x} x2={x + RW} y1={y} y2={y} className="ridge__base" />
              <text x={x + RW + 12} y={y - 4} className="ridge__label">
                {L.label}
              </text>
              <text x={x + RW + 12} y={y + 14} className="ridge__sd">
                spread {sets[L.key].sd.toFixed(4)}
              </text>
            </g>
          );
        })}
        {/* linked mean points, one per layer */}
        <polyline
          points={LAYERS.map((_, i) => {
            const { x, y } = base(i);
            return `${x + mx},${y}`;
          }).join(' ')}
          className="ridge__link"
        />
        {LAYERS.map((L, i) => {
          const { x, y } = base(i);
          return <circle key={L.key} cx={x + mx} cy={y} r="6" className="ridge__pt" />;
        })}
        {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((t) => (
          <text key={t} x={X0 + (t / HI) * RW} y={Y0 + 24} textAnchor="middle" className="ridge__tick">
            {t.toFixed(1)}
          </text>
        ))}
        <text x={X0 + RW} y={Y0 + 44} textAnchor="end" className="ridge__axis">
          speechiness →
        </text>
      </svg>
      <div className="ridges__foot">
        <p className="viz__readout" aria-live="polite">
          The white points mark the same mean on every layer; only the spread shrinks. Spread at n = 10, 50, 200:{' '}
          <b>
            {SIZES.map((n) => sets[n].sd.toFixed(4)).join(', ')}
          </b>
          . Theory says σ/√n = {SIZES.map((n) => (data.sd / Math.sqrt(n)).toFixed(4)).join(', ')}.
        </p>
        <button type="button" className="btn btn--ink" onClick={() => setSeed((x) => x + 1)}>
          Draw again
        </button>
      </div>
      <p className="note">
        4,000 real tracks (of 176,773), skew 3.10; 2,000 samples per layer, simulated in your browser. Each layer is
        scaled to its own peak; tracks above 0.5 are left off the top layer. Axis values read on the front layer. The report’s values: 0.0627, 0.0286, 0.0143.
      </p>
    </figure>
  );
}

/* ---------- Forking paths: every decision between the raw file and the answer ---------- */

const F = {
  raw: { x: 24, y: 200, label: '232,725 rows', kind: 'step', info: 'The Ultimate Spotify Tracks DB: 232,725 rows, many of them the same track listed under several genres.' },
  dup: { x: 24, y: 330, label: 'keep duplicates', kind: 'drop', parent: 'raw', info: 'Not taken: keeping tracks listed under several genres would count the same song many times.' },
  clean: { x: 150, y: 200, label: '176,773 tracks', kind: 'step', parent: 'raw', info: 'Duplicates removed: 176,773 unique tracks, the population for every test that follows.' },
  t1: { x: 300, y: 60, label: 'key → valence', kind: 'test', parent: 'clean', info: 'Test 1: do major-key songs sound happier than minor-key ones? t = 1.22, p = 0.111.' },
  t1r: { x: 470, y: 60, label: 'p = 0.111', kind: 'null', parent: 't1', info: 'Not significant. Key alone does not separate happy-sounding songs from sad ones.' },
  t2: { x: 300, y: 200, label: 'mood → popularity', kind: 'test', parent: 'clean', info: 'Test 2: are positive songs more popular? 36.84 against 36.09. t = 8.86, p < 0.001.' },
  t2a: { x: 470, y: 160, label: 'd = 0.043', kind: 'find', parent: 't2', info: 'Significant, and negligible: the effect size is d = 0.043, under one popularity point.' },
  t2b: { x: 470, y: 240, label: 'd = 0.093', kind: 'find', parent: 't2', info: 'Dropping zero-popularity tracks doubles the effect to d = 0.093. Still negligible.' },
  reg: { x: 300, y: 340, label: 'regression', kind: 'test', parent: 'clean', info: 'Four audio features together explain 16% of popularity (R² = 0.162). Holding the rest fixed, valence turns negative: −12.25.' },
  r50: { x: 470, y: 300, label: 'n=50 · 14.2%', kind: 'find', parent: 'reg', info: 'Resampling studies of 50 tracks: the valence coefficient comes out with the wrong sign 14.2% of the time.' },
  r200: { x: 470, y: 345, label: 'n=200 · 2.0%', kind: 'find', parent: 'reg', info: 'At 200 tracks, the wrong sign shows up 2.0% of the time.' },
  r1k: { x: 470, y: 390, label: 'n=1,000 · 0%', kind: 'find', parent: 'reg', info: 'At 1,000 tracks it never flips: 0%.' },
};

export function ForkTree() {
  const [sel, setSel] = useState('t2a');
  const lit = new Set();
  for (let k = sel; k; k = F[k].parent) lit.add(k);
  const ids = Object.keys(F);
  return (
    <figure className="fork viz">
      <svg viewBox="0 0 600 430" role="group" aria-label="The analysis as forking paths, from the raw file to each result">
        {ids
          .filter((k) => F[k].parent)
          .map((k) => {
            const a = F[F[k].parent];
            const b = F[k];
            return (
              <path
                key={`e-${k}`}
                d={`M${a.x},${a.y} C${(a.x + b.x) / 2},${a.y} ${(a.x + b.x) / 2},${b.y} ${b.x},${b.y}`}
                className={`fork__edge ${lit.has(k) ? 'is-lit' : ''} ${b.kind === 'drop' ? 'is-drop' : ''}`}
              />
            );
          })}
        {ids.map((k) => {
          const n = F[k];
          const on = sel === k;
          return (
            <g
              key={k}
              transform={`translate(${n.x} ${n.y})`}
              className={`fork__node fork__node--${n.kind} ${lit.has(k) ? 'is-lit' : ''} ${on ? 'is-sel' : ''}`}
              tabIndex={0}
              role="button"
              aria-pressed={on}
              aria-label={n.info}
              onClick={() => setSel(k)}
              onFocus={() => setSel(k)}
              onMouseEnter={() => setSel(k)}
            >
              <circle r="18" className="fork__hit" />
              {n.kind === 'find' ? <rect x="-7" y="-7" width="14" height="14" /> : <circle r={n.kind === 'step' ? 8 : 7} />}
              <text y={n.kind === 'step' || n.kind === 'drop' ? 26 : -14} x={n.kind === 'find' || n.kind === 'null' ? 14 : 0} textAnchor={n.kind === 'find' || n.kind === 'null' ? 'start' : 'middle'} dy={n.kind === 'find' || n.kind === 'null' ? 18 : 0} className="fork__label">
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="viz__readout" aria-live="polite">
        {F[sel].info}
      </figcaption>
    </figure>
  );
}
