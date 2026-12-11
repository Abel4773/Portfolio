import { useMemo, useState } from 'react';
import { Seg } from '../../components/ProjectLayout.jsx';

/* ---------- Clay ring: eight insights. Arc = quotes, height = people ---------- */

export const INSIGHTS = [
  { short: 'Long journeys', text: 'Simple tasks become long journeys, so people give up and turn to Google or the phone', q: 26, p: 9, c: 'var(--clay-lime)' },
  { short: 'Wrong device', text: 'They are digitally capable, but phones don’t suit them: the barrier is the device', q: 16, p: 6, c: 'var(--clay-sage)' },
  { short: 'Care split across apps', text: 'Care is split across apps and portals, so the NHS App can’t be the one place to check', q: 15, p: 7, c: 'var(--clay-deep)' },
  { short: 'Records unexplained', text: 'Records appear without explanation, and alarm or mislead', q: 15, p: 5, c: 'var(--clay-white)' },
  { short: 'Features undiscovered', text: 'Most features go undiscovered because nobody shows people how to use the app', q: 14, p: 7, c: 'var(--clay-cream)' },
  { short: 'Login friction', text: 'People accept login friction as the price of security, but it puts them off regular use', q: 13, p: 7, c: 'var(--clay-orange)' },
  { short: 'Wary of machine advice', text: 'People are mixed about their data but wary of machine advice: trust sits with people', q: 13, p: 6, c: 'var(--clay-teal)' },
  { short: 'Receive only', text: 'People use the app to receive things and turn to a person to act on them, because a person feels more certain', q: 12, p: 6, c: 'var(--clay-moss)' },
];

const CX = 430;
const CY = 330;
const K = 0.46; // vertical squash of the ring
const RIN = 118;
const ROUT = 268;
const GAP = 0.035;
const pt = (r, a, h = 0) => [CX + Math.cos(a) * r, CY + Math.sin(a) * r * K - h];
const arc = (r, a0, a1, h, steps = 28) => {
  const out = [];
  for (let i = 0; i <= steps; i++) out.push(pt(r, a0 + ((a1 - a0) * i) / steps, h));
  return out;
};
const poly = (pts) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const shade = (c, pct) => `color-mix(in srgb, ${c}, #0d1a1a ${pct}%)`;

export function ClayRing() {
  const [sel, setSel] = useState(0);
  const total = INSIGHTS.reduce((a, b) => a + b.q, 0);

  const segs = useMemo(() => {
    let a = (100 * Math.PI) / 180;
    return INSIGHTS.map((d, i) => {
      const span = (d.q / total) * Math.PI * 2;
      const a0 = a + GAP;
      const a1 = a + span - GAP;
      a += span;
      const mid = (a0 + a1) / 2;
      return { ...d, i, a0, a1, mid, h: 14 + d.p * 9 };
    });
  }, [total]);

  // Paint far segments first.
  const order = [...segs].sort((s, t) => Math.sin(s.mid) - Math.sin(t.mid));

  // Label anchors: spread pills into two columns of lanes so they never collide.
  const labels = segs.map((s) => {
    const [ax, ay] = pt((RIN + ROUT) / 2, s.mid, s.h);
    const left = Math.cos(s.mid) < 0;
    return { s, ax, ay, left };
  });
  const lane = (side) =>
    labels
      .filter((l) => l.left === side)
      .sort((a, b) => a.ay - b.ay)
      .forEach((l, k) => {
        l.ly = 46 + k * 50;
      });
  lane(true);
  lane(false);

  const d = segs[sel];
  return (
    <figure className="clay viz">
      <svg viewBox="0 0 860 560" role="group" aria-label="Eight insights as a ring: each slice's length is the number of quotes, its height the number of people">
        <ellipse cx={CX} cy={CY + 34} rx={ROUT + 40} ry={(ROUT + 40) * K} className="clay__shadow" />
        {order.map((s) => {
          const up = s.i === sel ? 18 : 0;
          const h = s.h + up;
          const outerTop = arc(ROUT, s.a0, s.a1, h);
          const outerBot = arc(ROUT, s.a0, s.a1, up);
          const innerTop = arc(RIN, s.a0, s.a1, h);
          const innerBot = arc(RIN, s.a0, s.a1, up);
          return (
            <g
              key={s.short}
              className={`clay__seg ${s.i === sel ? 'is-sel' : ''}`}
              tabIndex={0}
              role="button"
              aria-pressed={s.i === sel}
              aria-label={`${s.text}. ${s.q} quotes from ${s.p} people.`}
              onMouseEnter={() => setSel(s.i)}
              onFocus={() => setSel(s.i)}
              onClick={() => setSel(s.i)}
            >
              <polygon points={poly([...innerTop, ...innerBot.reverse()])} style={{ fill: shade(s.c, 34) }} />
              <polygon points={poly([pt(RIN, s.a0, h), pt(ROUT, s.a0, h), pt(ROUT, s.a0, up), pt(RIN, s.a0, up)])} style={{ fill: shade(s.c, 16) }} />
              <polygon points={poly([pt(RIN, s.a1, h), pt(ROUT, s.a1, h), pt(ROUT, s.a1, up), pt(RIN, s.a1, up)])} style={{ fill: shade(s.c, 16) }} />
              <polygon points={poly([...outerTop, ...outerBot.reverse()])} style={{ fill: shade(s.c, 22) }} />
              <polygon points={poly([...outerTop, ...arc(RIN, s.a1, s.a0, h)])} style={{ fill: s.c }} className="clay__top" />
            </g>
          );
        })}
        {labels.map(({ s, ax, ay, left, ly }) => {
          const w = s.short.length * 7.6 + 26;
          const px = left ? 14 : 846 - w;
          const ex = left ? px + w : px;
          return (
            <g key={`l-${s.short}`} className={`clay__label ${s.i === sel ? 'is-sel' : ''}`} aria-hidden="true">
              <polyline points={`${ex},${ly} ${ax},${ly} ${ax},${ay - (s.i === sel ? 18 : 0)}`} className="clay__leader" />
              <rect x={px} y={ly - 15} width={w} height="30" rx="15" style={{ fill: s.c }} />
              <text x={px + w / 2} y={ly + 5} textAnchor="middle" className={s.c.includes('deep') ? 'is-dark' : ''}>
                {s.short}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="viz__readout" aria-live="polite">
        <b>{d.text}.</b> {d.q} quotes from {d.p} of 10 people.
      </figcaption>
      <p className="clay__key">Slice length: quotes. Slice height: how many of the ten people said it. Point at a slice.</p>
    </figure>
  );
}

/* ---------- Window map: where people went instead ---------- */

const PEOPLE = ['P01', 'P02', 'P03', 'P04', 'P05', 'P06', 'P07', 'P08', 'P09', 'P10'];
const MED = new Set(['P03', 'P04', 'P05', 'P09', 'P10']);
// Coded comments per participant (team's f4 coding).
const ROUTES = [
  { id: 'out', title: 'Google, AI, other portals', x: 30, y: 40, vals: [8, 3, 0, 2, 8, 2, 1, 8, 1, 2], c: 'var(--clay-lime)', verb: 'went outside the app' },
  { id: 'human', title: 'A person, paper, the phone', x: 30, y: 270, vals: [5, 5, 3, 2, 2, 2, 2, 3, 0, 0], c: 'var(--clay-orange)', verb: 'preferred a person, paper or the phone' },
  { id: 'long', title: 'Gave up: too many steps', x: 640, y: 150, vals: [8, 11, 2, 2, 4, 1, 0, 7, 0, 0], c: 'var(--clay-teal)', verb: 'hit a long journey for a simple task' },
];
const APP = { x: 330, y: 120, w: 240, h: 190 };
const WIN_W = 220;
const WIN_H = 92;

function Win({ x, y, w, h, title, fill, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="4" y="4" width={w} height={h} className="win__drop" />
      <rect width={w} height={h} className="win__body" />
      <rect width={w} height="20" style={{ fill }} className="win__bar" />
      {[5, 9, 13].map((ly) => (
        <line key={ly} x1="8" x2={w - 8} y1={ly + 0.5} y2={ly + 0.5} className="win__stripe" />
      ))}
      <rect x={w / 2 - title.length * 3.5 - 8} y="3" width={title.length * 7 + 16} height="14" style={{ fill }} />
      <text x={w / 2} y="14.5" textAnchor="middle" className="win__title">
        {title}
      </text>
      {children}
    </g>
  );
}

export function JourneyMap() {
  const [who, setWho] = useState('all');
  const idx = who === 'all' ? null : PEOPLE.indexOf(who);
  const anchor = { out: [APP.x, APP.y + 40], human: [APP.x, APP.y + APP.h - 40], long: [APP.x + APP.w, APP.y + APP.h / 2] };
  const target = (r) => (r.id === 'long' ? [r.x, r.y + WIN_H / 2] : [r.x + WIN_W, r.y + WIN_H / 2]);

  const stat = (r) => {
    if (idx === null) {
      const n = r.vals.filter((v) => v > 0).length;
      return { n, label: `${n} of 10 people`, w: 1 + n * 0.9 };
    }
    const v = r.vals[idx];
    return { n: v, label: v ? `${v} coded comment${v === 1 ? '' : 's'}` : 'never', w: v ? 1 + v * 0.7 : 0 };
  };

  const summary =
    idx === null
      ? 'Nine of ten went outside the app, eight preferred a person, paper or the phone, and seven hit a long journey for a simple task.'
      : `${who}${MED.has(who) ? ' (medical background)' : ''}: ${ROUTES.map((r) => (r.vals[idx] ? `${r.verb} (${r.vals[idx]})` : null))
          .filter(Boolean)
          .join('; ') || 'stayed inside the app'}.`;

  return (
    <figure className="journey viz">
      <div className="journey__pick">
        <Seg
          light
          label="Whose journeys"
          options={[{ value: 'all', label: 'Everyone' }, ...PEOPLE.map((p) => ({ value: p, label: p.replace('P', '') }))]}
          value={who}
          onChange={setWho}
        />
      </div>
      <svg viewBox="0 0 900 420" role="img" aria-label={`Map of where people went instead of the NHS App. ${summary}`}>
        <defs>
          <marker id="arrowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="journey__head" />
          </marker>
        </defs>
        {ROUTES.map((r) => {
          const s = stat(r);
          const [x1, y1] = anchor[r.id];
          const [x2, y2] = target(r);
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          return (
            <g key={r.id} className={`journey__route ${s.w ? '' : 'is-off'}`}>
              <path d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`} style={{ strokeWidth: s.w }} className="journey__edge" markerEnd="url(#arrowhead)" />
              <g transform={`translate(${mx} ${my})`}>
                <rect x={-s.label.length * 3.4 - 8} y="-11" width={s.label.length * 6.8 + 16} height="22" rx="11" className="journey__chip" />
                <text y="4" textAnchor="middle" className="journey__elabel">
                  {s.label}
                </text>
              </g>
            </g>
          );
        })}
        <Win {...APP} title="NHS App" fill="var(--clay-white)">
          {[
            ['Appointments', 34],
            ['Prescriptions', 74],
            ['Records', 114],
            ['Messages', 154],
          ].map(([t, yy]) => (
            <g key={t} transform={`translate(18 ${yy})`}>
              <rect width={WIN_W - 30} height="24" className="win__inner" />
              <text x="10" y="16" className="win__item">
                {t}
              </text>
            </g>
          ))}
        </Win>
        {ROUTES.map((r) => (
          <Win key={r.id} x={r.x} y={r.y} w={WIN_W} h={WIN_H} title={r.title} fill={r.c}>
            <text x={WIN_W / 2} y="62" textAnchor="middle" className="win__count">
              {stat(r).n}
            </text>
          </Win>
        ))}
      </svg>
      <figcaption className="viz__readout" aria-live="polite">
        {summary}
      </figcaption>
    </figure>
  );
}
