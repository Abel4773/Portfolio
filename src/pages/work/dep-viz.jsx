import { useState } from 'react';
import { Seg } from '../../components/ProjectLayout.jsx';

/* ---------- Concept scores as stepped black-and-white extrusions ---------- */

const CONCEPTS = [
  { id: 'C1', oct: 4.0, nov: 3.14 },
  { id: 'C2', oct: 3.3, nov: 2.29 },
  { id: 'C3', oct: 3.65, nov: 3.07 },
  { id: 'C4', oct: 3.9, nov: 3.36, chosen: true },
];

export function ConceptSteps() {
  const [round, setRound] = useState('nov');
  const W = 560;
  const H = 440;
  const w = 150;
  const d = 34;
  // Steps start at a score of 2.0 so the differences read; the caption says so.
  const top = (s) => H - 20 - ((s - 2) / 2.2) * (H - 70);
  return (
    <div className="steps">
      <svg
        viewBox={`0 0 ${W + d} ${H}`}
        role="img"
        aria-label={`Concept scores out of 5, ${round === 'oct' ? 'first round in October' : 're-scored in November'}: ${CONCEPTS.map(
          (c) => `${c.id} ${c[round].toFixed(2)}`,
        ).join(', ')}. C4 was chosen.`}
      >
        {CONCEPTS.map((c, i) => {
          const x = 8 + i * 128;
          const y = top(c[round]);
          return (
            <g key={c.id} className="steps__bar" style={{ transform: `translate(${x}px, ${y}px)` }}>
              <polygon points={`${w},0 ${w + d},${d} ${w + d},${H} ${w},${H}`} className="steps__shade" />
              <rect width={w} height={H} className="steps__face" />
              <line x1="0" x2={w} y1="1.5" y2="1.5" className="steps__rule" />
              <text x="12" y="30" className="steps__big">
                {c[round].toFixed(2)}
              </text>
              <text x="12" y="52" className="steps__small">
                {c.id}
                {c.chosen ? ' · chosen' : ''}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="steps__note">Concept scores out of 5, steps drawn from 2.0.</p>
      <Seg
        light
        label="Scoring round"
        options={[
          { value: 'oct', label: 'October scoring' },
          { value: 'nov', label: 'Re-scored on R1–R8' },
        ]}
        value={round}
        onChange={setRound}
      />
    </div>
  );
}

/* ---------- The build as a move tree ---------- */

const N = {
  brief: { x: 34, y: 230, kind: 'root', label: 'Brief', info: 'A campus technician needs to tow, climb stairs and carry the same kit. Four concepts answered it.' },
  c1: { x: 178, y: 66, p: 'brief', kind: 'cut', label: 'C1', edge: 'Oct 4.00', info: 'C1 led in October (4.00) but dropped to 3.14 once scored against requirements R1–R8.' },
  c2: { x: 178, y: 140, p: 'brief', kind: 'cut', label: 'C2', edge: 'Oct 3.30', info: 'C2 scored lowest on re-scoring: 2.29.' },
  c3: { x: 178, y: 336, p: 'brief', kind: 'cut', label: 'C3', edge: 'Oct 3.65', info: 'C3 re-scored at 3.07.' },
  c4: { x: 178, y: 230, p: 'brief', kind: 'move', label: 'C4', edge: 'Oct 3.90', info: 'C4, the lift-shell backpack, re-scored highest at 3.36 and grew the tow mode and stair wheels.' },
  c1x: { x: 272, y: 66, p: 'c1', kind: 'fail', label: '3.14', edge: 'R1–R8' },
  c2x: { x: 272, y: 140, p: 'c2', kind: 'fail', label: '2.29', edge: 'R1–R8' },
  c3x: { x: 272, y: 336, p: 'c3', kind: 'fail', label: '3.07', edge: 'R1–R8' },
  v1: { x: 330, y: 230, p: 'c4', kind: 'move', label: 'v1', edge: 'print', info: 'v1: pivot holes modelled at Ø8.3 printed at Ø7.96. The M8 bolts would not go in.' },
  v1x: { x: 382, y: 330, p: 'v1', kind: 'fail', label: 'Ø7.96', edge: 'bolts jam' },
  v2: { x: 452, y: 230, p: 'v1', kind: 'move', label: 'v2', edge: 'Ø8.5', info: 'v2: clearance raised to Ø8.5. Still tight; the holes had to be drilled and the plunger would not thread.' },
  v2x: { x: 504, y: 330, p: 'v2', kind: 'fail', label: 'drilled', edge: 'still tight' },
  v3: { x: 574, y: 230, p: 'v2', kind: 'move', label: 'v3', edge: '+0.2 comp.', info: 'v3: 0.2 mm slicer compensation and every hole fits as printed. But the ride pin missed its hole by 4.8 mm, about 13°.' },
  v3x: { x: 626, y: 330, p: 'v3', kind: 'fail', label: '−13°', edge: 'pin misses' },
  v4: { x: 696, y: 230, p: 'v3', kind: 'move', label: 'v4', edge: 'hole −13°', info: 'v4: ride hole moved to where the linkage actually settles, Ø7.0 chamfered latch holes. 10/10 one-motion locks.' },
};
const TESTS = [
  ['T1', 'fit ✓', 'pass', 'T1 fit: every part seats by hand with the intended slip fit.'],
  ['T2', '6.06 s', 'pass', 'T2 fold time: 6.06 s stow to ride, 5.69 s back, against a 10 s target.'],
  ['T3', '38/40', 'part', 'T3 lock reliability: 38 of 40 first-time locks over 20 cycles. Both misses were ride to stow.'],
  ['T4', 'held', 'pass', 'T4 ride lock: held under weight and a hand push, with both locks and with the lip alone.'],
  ['T5', '0/10', 'pass', 'T5 stow lock: shaken and inverted ten times, zero drops.'],
  ['T6', '≈80°', 'pass', 'T6 spring assist: snaps over centre at about 80°.'],
  ['T7', '23.3 s', 'pass', 'T7 untrained users: 18, 26 and 26 s, all pausing at the knee joint.'],
];
TESTS.forEach(([id, label, kind, info], k) => {
  N[id] = { x: 860, y: 52 + k * 60, p: 'v4', kind: kind === 'pass' ? 'leaf' : 'part', label: `${id} ${label}`, info, edge: '' };
});

const chain = (id) => {
  const out = new Set();
  for (let c = id; c; c = N[c].p) out.add(c);
  return out;
};

export function BuildTree() {
  const [sel, setSel] = useState('v4');
  const lit = chain(sel);
  const ids = Object.keys(N);
  return (
    <figure className="tree viz">
      <svg viewBox="0 0 980 450" role="group" aria-label="The project as a decision tree: four concepts, four prints, seven tests">
        <defs>
          <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" className="tree__hatch" />
          </pattern>
        </defs>
        <rect x="14" y="200" width="12" height="60" fill="url(#hatch)" />
        <line x1="26" y1="200" x2="26" y2="260" className="tree__edge" />
        {ids
          .filter((id) => N[id].p)
          .map((id) => {
            const a = N[N[id].p];
            const b = N[id];
            const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            return (
              <g key={`e-${id}`} className={lit.has(id) ? 'is-lit' : ''}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="tree__edge" />
                {b.edge && (
                  <text transform={`translate(${mx} ${my}) rotate(${ang}) translate(0 -6)`} textAnchor="middle" className="tree__elabel">
                    {b.edge}
                  </text>
                )}
              </g>
            );
          })}
        {ids.map((id) => {
          const n = N[id];
          const leafish = n.kind === 'fail' || n.kind === 'leaf' || n.kind === 'part';
          const on = lit.has(id);
          const focusable = !!n.info;
          return (
            <g
              key={id}
              className={`tree__node tree__node--${n.kind} ${on ? 'is-lit' : ''} ${sel === id ? 'is-sel' : ''}`}
              transform={`translate(${n.x} ${n.y})`}
              tabIndex={focusable ? 0 : undefined}
              role={focusable ? 'button' : undefined}
              aria-label={focusable ? n.info : undefined}
              onMouseEnter={focusable ? () => setSel(id) : undefined}
              onFocus={focusable ? () => setSel(id) : undefined}
              onClick={focusable ? () => setSel(id) : undefined}
            >
              {leafish ? <rect x="-5" y="-9" width="10" height="18" /> : n.kind === 'root' ? null : <circle r="7" />}
              {focusable && <circle r="16" className="tree__hit" />}
              <text x={leafish ? 12 : 0} y={leafish ? 4 : -14} textAnchor={leafish ? 'start' : 'middle'} className="tree__label">
                {n.kind === 'root' ? '' : n.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="viz__readout" aria-live="polite">
        {N[sel].info}
      </figcaption>
      <p className="tree__key">Filled circle: kept. Open circle: dropped. Filled bar: test passed. Open bar: dead end. Half bar: partial.</p>
    </figure>
  );
}
