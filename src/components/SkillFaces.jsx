import { useEffect, useRef, useState } from 'react';

/* A radar chart drawn with a face. Each spoke is a skill; the photo is cut into
   wedges around the face centre and each wedge is stretched so its tip lands on
   that skill's value. Hover or focus a card and the face relaxes back to itself. */

const S = 400; // viewBox size
const C = S / 2;
const R = 176; // chart radius

const angle = (i, n) => -Math.PI / 2 + (i * 2 * Math.PI) / n;

// Affine transform that maps triangle (s0,s1,s2) onto (d0,d1,d2)
function affine(s, d) {
  const [[x0, y0], [x1, y1], [x2, y2]] = s;
  const [[u0, v0], [u1, v1], [u2, v2]] = d;
  const det = x0 * (y1 - y2) + x1 * (y2 - y0) + x2 * (y0 - y1);
  const a = (u0 * (y1 - y2) + u1 * (y2 - y0) + u2 * (y0 - y1)) / det;
  const b = (v0 * (y1 - y2) + v1 * (y2 - y0) + v2 * (y0 - y1)) / det;
  const c = (u0 * (x2 - x1) + u1 * (x0 - x2) + u2 * (x1 - x0)) / det;
  const dd = (v0 * (x2 - x1) + v1 * (x0 - x2) + v2 * (x1 - x0)) / det;
  const e = (u0 * (x1 * y2 - x2 * y1) + u1 * (x2 * y0 - x0 * y2) + u2 * (x0 * y1 - x1 * y0)) / det;
  const f = (v0 * (x1 * y2 - x2 * y1) + v1 * (x2 * y0 - x0 * y2) + v2 * (x0 * y1 - x1 * y0)) / det;
  return [a, b, c, dd, e, f];
}

// Grow a triangle a little away from its centroid so neighbouring wedges overlap (no hairline seams)
function grow(t, px) {
  const gx = (t[0][0] + t[1][0] + t[2][0]) / 3;
  const gy = (t[0][1] + t[1][1] + t[2][1]) / 3;
  return t.map(([x, y]) => {
    const dx = x - gx;
    const dy = y - gy;
    const l = Math.hypot(dx, dy) || 1;
    return [x + (dx / l) * px, y + (dy / l) * px];
  });
}

function draw(ctx, img, face, values, t, scale) {
  const n = values.length;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, S, S);
  const src = (i) => [face.cx + face.r * Math.cos(angle(i, n)), face.cy + face.r * Math.sin(angle(i, n))];
  const dst = (i) => {
    const v = values[i] + (1 - values[i]) * t;
    return [C + R * v * Math.cos(angle(i, n)), C + R * v * Math.sin(angle(i, n))];
  };
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const s = [[face.cx, face.cy], src(i), src(j)];
    const d = [[C, C], dst(i), dst(j)];
    const [a, b, c, dd, e, f] = affine(s, d);
    const clip = grow(d, 0.8);
    ctx.save();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.beginPath();
    ctx.moveTo(...clip[0]);
    ctx.lineTo(...clip[1]);
    ctx.lineTo(...clip[2]);
    ctx.closePath();
    ctx.clip();
    ctx.transform(a, b, c, dd, e, f);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
  }
}

function FaceChart({ group, index }) {
  const canvas = useRef(null);
  const img = useRef(null);
  const tRef = useRef(0);
  const raf = useRef(0);
  const [relaxed, setRelaxed] = useState(false);
  const [sel, setSel] = useState(null);
  const [fi, setFi] = useState(0);
  const face = group.faces[fi];
  const n = group.skills.length;
  const values = group.skills.map((s) => s.v);

  const paint = (t) => {
    const cv = canvas.current;
    if (!cv || !img.current) return;
    const scale = cv.width / S;
    draw(cv.getContext('2d'), img.current, face, values, t, scale);
  };

  useEffect(() => {
    const cv = canvas.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => {
      const w = cv.getBoundingClientRect().width || S;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(w * dpr);
      paint(tRef.current);
    };
    let live = true;
    const im = new Image();
    im.decoding = 'async';
    im.src = face.src;
    im.onload = () => {
      if (!live) return;
      img.current = im;
      size();
    };
    // warm the next photo so stepping through is instant
    const next = group.faces[(fi + 1) % group.faces.length];
    if (next !== face) new Image().src = next.src;
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    return () => {
      live = false;
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [face.src]);

  useEffect(() => {
    const target = relaxed ? 1 : 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    cancelAnimationFrame(raf.current);
    if (reduce) {
      tRef.current = target;
      paint(target);
      return;
    }
    const from = tRef.current;
    const start = performance.now();
    const dur = 520;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      tRef.current = from + (target - from) * e;
      paint(tRef.current);
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [relaxed]);

  const current = sel === null ? null : group.skills[sel];

  return (
    <figure
      className="face"
      onMouseEnter={() => setRelaxed(true)}
      onMouseLeave={() => {
        setRelaxed(false);
        setSel(null);
      }}
    >
      <div className="face__stage">
        <canvas ref={canvas} className="face__canvas" aria-hidden="true" />
        <svg viewBox={`0 0 ${S} ${S}`} className="face__chart" aria-hidden="true">
          <circle cx={C} cy={C} r={R} className="face__ring" />
          {group.skills.map((s, i) => {
            const a = angle(i, n);
            return (
              <line
                key={s.k}
                x1={C}
                y1={C}
                x2={C + R * Math.cos(a)}
                y2={C + R * Math.sin(a)}
                className={`face__spoke ${sel === i ? 'is-sel' : ''}`}
              />
            );
          })}
        </svg>
        <ul className="face__labels">
          {group.skills.map((s, i) => {
            const a = angle(i, n);
            const x = 50 + ((R + 10) / S) * 100 * Math.cos(a);
            const y = 50 + ((R + 10) / S) * 100 * Math.sin(a);
            const side = Math.cos(a) > 0.2 ? 'is-r' : Math.cos(a) < -0.2 ? 'is-l' : 'is-c';
            const vert = Math.sin(a) < -0.7 ? 'is-top' : Math.sin(a) > 0.7 ? 'is-bot' : '';
            return (
              <li key={s.k} className={`face__label ${side} ${vert}`} style={{ left: `${x}%`, top: `${y}%` }}>
                <button
                  type="button"
                  aria-pressed={sel === i}
                  onFocus={() => {
                    setSel(i);
                    setRelaxed(true);
                  }}
                  onBlur={() => setRelaxed(false)}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => setSel(i)}
                >
                  {s.k}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="face__cap">
        <span className="face__no">{String(index + 1).padStart(2, '0')}</span>
        <span>
          <b>{group.h}</b>
          <span className="face__read" aria-live="polite">
            {current ? current.d : group.note}
          </span>
        </span>
        {group.faces.length > 1 && (
          <button type="button" className="face__next" onClick={() => setFi((fi + 1) % group.faces.length)}>
            Another face <span aria-hidden="true">{fi + 1}/{group.faces.length}</span>
          </button>
        )}
      </figcaption>
    </figure>
  );
}

export default function SkillFaces({ groups }) {
  return (
    <div className="faces">
      {groups.map((g, i) => (
        <FaceChart key={g.h} group={g} index={i} />
      ))}
    </div>
  );
}
