import { useEffect, useRef, useState } from 'react';
import { ProjectLayout, Chapter, Suggestion, Seg } from '../../components/ProjectLayout.jsx';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion.js';
import { ConceptSteps, BuildTree } from './dep-viz.jsx';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/600.css';
import '../../themes/tool-trailer.css';

/* ---------------- Modes: one shell, three ways to move it ---------------- */

const MODES = {
  ride: {
    label: 'Ride',
    body: 'translate(0px, 0px) rotate(0deg)',
    arm: 'rotate(0deg)',
    bar: 'rotate(0deg)',
    tri: 1,
    straps: 0,
    text: 'Towed behind the bike with the wheels locked down. A super-swivel rod end on the drawbar lets the bike lean while the trailer stays upright.',
  },
  trolley: {
    label: 'Trolley',
    body: 'translate(30px, 56px) rotate(-65deg)',
    arm: 'rotate(85deg)',
    bar: 'rotate(-48.6deg)',
    tri: 1,
    straps: 0,
    text: 'Tilted 65° onto the tri-star stair wheels. The road wheels fold flat and the drawbar becomes the handle, so it climbs stairs.',
  },
  worn: {
    label: 'Worn',
    body: 'translate(150px, 40px) rotate(-90deg)',
    arm: 'rotate(85deg)',
    bar: 'rotate(131.4deg)',
    tri: 0,
    straps: 1,
    text: 'Tri-stars off, wheels folded 85° against the shell, drawbar folded. Shoulder straps and hip wings take the load through doors and plant rooms.',
  },
};

function ModeDiagram({ mode }) {
  const m = MODES[mode];
  const t = { transition: 'transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s' };
  return (
    <svg viewBox="0 0 640 400" className="mode-svg" role="img" aria-label={`Side view of the trailer in ${m.label.toLowerCase()} mode`}>
      <line x1="20" y1="350" x2="620" y2="350" stroke="var(--on-trance-2)" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
      <g style={{ ...t, transform: m.body, transformOrigin: '150px 270px' }}>
        {/* drawbar on the roof hinge */}
        <g style={{ ...t, transform: m.bar, transformOrigin: '420px 150px' }}>
          <line x1="420" y1="150" x2="570" y2="320" stroke="var(--lilac)" strokeWidth="8" strokeLinecap="round" />
          <circle cx="570" cy="320" r="9" fill="var(--lime)" />
        </g>
        {/* shell: aluminium pan below the split line, PA6 shell above */}
        <path d="M150 265 L150 205 Q150 150 205 150 L425 150 Q437 150 437 162 L437 255 Q437 265 427 265 Z" fill="var(--lilac-3)" />
        <path d="M150 265 L150 222 L437 222 L437 255 Q437 265 427 265 Z" fill="#a7a7a1" />
        <line x1="150" y1="222" x2="437" y2="222" stroke="var(--ink)" strokeWidth="2" />
        <rect x="250" y="168" width="150" height="10" rx="4" fill="var(--ink)" opacity="0.35" />
        <rect x="250" y="186" width="150" height="10" rx="4" fill="var(--ink)" opacity="0.35" />
        {/* straps on the back panel */}
        <g style={{ ...t, opacity: m.straps }}>
          <path d="M190 265 C 200 310, 260 310, 270 265" fill="none" stroke="var(--lime)" strokeWidth="7" strokeLinecap="round" />
          <path d="M320 265 C 330 310, 390 310, 400 265" fill="none" stroke="var(--lime)" strokeWidth="7" strokeLinecap="round" />
        </g>
        {/* wheel arm + road wheel */}
        <g style={{ ...t, transform: m.arm, transformOrigin: '300px 262px' }}>
          <line x1="300" y1="262" x2="300" y2="324" stroke="var(--lilac)" strokeWidth="9" strokeLinecap="round" />
          <circle cx="300" cy="324" r="26" fill="var(--ink)" stroke="var(--lilac)" strokeWidth="6" />
          <circle cx="300" cy="324" r="6" fill="var(--lime)" />
        </g>
        {/* tri-star stair wheels */}
        <g style={{ ...t, opacity: m.tri }}>
          {[0, 120, 240].map((a) => {
            const r = (a * Math.PI) / 180;
            return <circle key={a} cx={150 + Math.cos(r) * 18} cy={275 + Math.sin(r) * 18} r="12" fill="var(--ink)" stroke="var(--lilac)" strokeWidth="4" />;
          })}
          <circle cx="150" cy="275" r="5" fill="var(--lime)" />
        </g>
      </g>
    </svg>
  );
}

/* ---------------- The ride lock: v3 missed, v4 hit ---------------- */

const SETTLE = 77; // where the linkage actually comes to rest (degrees of arm travel)
const HOLES = { v3: 90, v4: SETTLE };
const R_PIN = 92; // drawing radius of the plunger path on the bracket disc

function LockDemo() {
  const reduced = usePrefersReducedMotion();
  const [ver, setVer] = useState('v3');
  const [angle, setAngle] = useState(0);
  const raf = useRef();

  const hole = HOLES[ver];
  const atStop = angle >= SETTLE - 0.01;
  const locked = Math.abs(angle - hole) < 1.5;
  const stowLocked = angle < 1.5;

  const release = () => {
    cancelAnimationFrame(raf.current);
    if (reduced) return setAngle(SETTLE);
    const start = performance.now();
    const from = angle;
    const tick = (now) => {
      const k = Math.min(1, (now - start) / 650);
      const e = 1 - Math.pow(1 - k, 4);
      setAngle(from + (SETTLE - from) * e);
      if (k < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // Disc geometry: 0° of arm travel = stowed (pointing up-left), travel sweeps clockwise.
  const toXY = (deg, r = R_PIN) => {
    const a = ((-150 + deg) * Math.PI) / 180;
    return [160 + Math.cos(a) * r, 160 + Math.sin(a) * r];
  };
  const [px, py] = toXY(angle);
  const [hx, hy] = toXY(hole);
  const [sx, sy] = toXY(0);
  const [ax, ay] = toXY(angle, 150);

  let status;
  if (stowLocked) status = <>Stowed. The pin sits in the stow hole: <b>locked</b>.</>;
  else if (locked) status = <><b>Click. Locked in one motion.</b> This is v4: 10 out of 10 tries, no help needed.</>;
  else if (atStop)
    status = (
      <>
        The linkage has stopped, but the pin is <b>13° short</b> of the hole: <b>4.8 mm</b>, measured from ink on the pin.
        Locking took a slap on the knee every time.
      </>
    );
  else status = <>Arm swinging… {Math.round(angle)}° of travel. The linkage stops at about {SETTLE}°.</>;

  return (
    <Suggestion
      title="Find the ride hole"
      intro="Swing the wheel arm down, or release the spring. CAD put the ride hole at 90°; the real linkage stops at about 77°. Compare the v3 and v4 brackets."
    >
      <div className="lock">
        <svg viewBox="0 0 320 320" className="lock__svg" role="img" aria-label={`Bracket disc, ${ver} hole at ${hole} degrees, arm at ${Math.round(angle)} degrees`}>
          <circle cx="160" cy="160" r="128" fill="var(--lilac)" />
          <circle cx="160" cy="160" r={R_PIN} fill="none" stroke="var(--lilac-3)" strokeWidth="2" strokeDasharray="3 6" />
          <circle cx="160" cy="160" r="16" fill="var(--ink)" />
          {/* stow hole and the ride hole for this version */}
          <circle cx={sx} cy={sy} r="11" fill="var(--ink)" />
          <circle cx={hx} cy={hy} r="11" fill={locked ? 'var(--lime)' : 'var(--ink)'} stroke={locked ? 'var(--ink)' : 'none'} strokeWidth="3" />
          {ver === 'v4' && (() => {
            const [gx, gy] = toXY(90);
            return <circle cx={gx} cy={gy} r="11" fill="none" stroke="var(--ink-3)" strokeWidth="2" strokeDasharray="3 3" />;
          })()}
          {/* arm */}
          <line x1="160" y1="160" x2={ax} y2={ay} stroke="var(--trance)" strokeWidth="22" strokeLinecap="round" opacity="0.9" />
          {/* plunger pin and ink mark */}
          <circle cx={px} cy={py} r="8" fill={locked || stowLocked ? 'var(--lime)' : '#b78cff'} stroke="var(--ink)" strokeWidth="3" />
          {atStop && !locked && <line x1={px} y1={py} x2={hx} y2={hy} stroke="#b78cff" strokeWidth="3" strokeDasharray="2 4" />}
        </svg>
        <div className="lock__controls">
          <Seg
            label="Bracket version"
            options={[
              { value: 'v3', label: 'v3 bracket' },
              { value: 'v4', label: 'v4 bracket' },
            ]}
            value={ver}
            onChange={setVer}
          />
          <div className="range">
            <label htmlFor="arm">
              Arm travel <output htmlFor="arm">{Math.round(angle)}°</output>
            </label>
            <input id="arm" type="range" min="0" max={SETTLE} step="0.5" value={angle} onChange={(e) => setAngle(+e.target.value)} />
          </div>
          <div className="lock__btns">
            <button type="button" className="btn btn--lime" onClick={release}>
              Release the spring
            </button>
            <button type="button" className="btn btn--ghost-light" onClick={() => setAngle(0)}>
              Fold it back
            </button>
          </div>
          <p className="suggest__out" aria-live="polite">
            {status}
          </p>
          <p className="note">Schematic of the bracket disc, not to scale. Angles and offsets are the measured values.</p>
        </div>
      </div>
    </Suggestion>
  );
}

const TESTS = [
  ['v4 lock', 'Unfold to ride ×10, no knee slap', '10/10 locked unaided (v3 needed a slap every time)', 'Pass'],
  ['T1 Fit', 'Bolts and plunger fitted by hand', 'All parts seat; slip-fit clearance as intended', 'Pass'],
  ['T2 Fold time', 'Stopwatch ×5 each way, target ≤ 10 s', 'Stow → ride 6.06 s; ride → stow 5.69 s', 'Pass'],
  ['T3 Lock reliability', '20 full cycles, first-time locks', '38/40; both misses were ride → stow', 'Partial'],
  ['T4 Ride lock holding', 'Weight at arm end + hand push; both locks, then lip only', 'Both held; slight knee flex', 'Pass'],
  ['T5 Stow lock holding', 'Shake and invert ×10', '0/10 drops; faint rattle from pivot play', 'Pass'],
  ['T6 Spring assist', 'Unfold slowly, photograph the snap', 'Snaps over centre at ≈80° (±5°)', 'Pass'],
  ['T7 Untrained users', '3 people, no instructions', '18, 26, 26 s (mean 23.3 s); all paused at the knee', 'Pass'],
];

const VERSIONS = [
  ['v1', 'Pivots modelled Ø8.3', 'Printed Ø7.96. M8 bolts would not fit.'],
  ['v2', 'Clearance raised to Ø8.5', 'Still tight; holes drilled. Plunger would not thread in.'],
  ['v3', '0.2 mm slicer hole compensation', 'Holes fit as printed. The ride pin missed its hole.'],
  ['v4', 'Ride hole moved 13°, Ø7.0 latch holes with chamfer', 'One-motion ride lock, 10/10.'],
];

const REQS = [
  ['R7 Fast, tool-free mode change', '≤ 10 s per wheel', 'Met', 'T2: 6.1 / 5.7 s; untrained users 23.3 s'],
  ['R8 Positive lock in every state', 'Locks first time; holds', 'Met', 'T3 38/40; T4 held; T5 0/10 drops'],
  ['R4 Hands-free carry', 'Straps + hip wings', 'Partly met', 'Worn mode modelled, not built'],
  ['R6 Handles stairs', 'Tri-star climbs stairs', 'Partly met', '169 mm clearance; Ø102 wheels limit kerbs'],
  ['R1 Low mass', 'Worn load ≤ 16 kg', 'Not verified', 'Hybrid build not yet weighed'],
  ['R2, R3, R5 Load, weather, towing', '≥ 25 kg; rain; stable at 15.5 mph', 'Untested', 'No load or ride trials (module rule)'],
];

const pill = (s) => (
  <span className={`pill ${s === 'Pass' || s === 'Met' ? 'pill--pass' : s === 'Partial' || s === 'Partly met' ? 'pill--partial' : 'pill--open'}`}>{s}</span>
);

export default function ToolTrailer() {
  const [mode, setMode] = useState('ride');
  return (
    <ProjectLayout
      slug="tool-trailer"
      title="Technician Tool Trailer"
      figure={<ConceptSteps />}
      lede={
        <>
          One tool case that a campus technician <b>tows</b> by bike, <b>rolls</b> up stairs and <b>wears</b> through
          the building, without repacking.
        </>
      }
      meta={[
        ['Module', 'DESE71009 Design Engineering Practice, Imperial, autumn 2026'],
        ['Role', 'Solo: research, concept, CAD, drawings, prototype, testing'],
        ['Tools', 'Fusion, Bambu X1C (PLA), Figma'],
        ['Result', '38/40 first-time locks, ≈6 s per wheel, 23 s for a first-time user'],
      ]}
    >
      <Chapter title="The problem" id="problem">
        <p className="callout">
          Bike between buildings, stairs inside, both hands for doors. <b>The kit that works for one leg of the journey
          fails the next.</b>
        </p>
        <p>
          Campus facilities technicians do several short jobs a day. Tools are carried by hand, or pushed in a cabinet
          that can’t leave the building. Wet wheels can’t come indoors, lifts are out, and folding has to be quick and
          has to feel locked. Of five products I benchmarked, none did all three modes: only the Burley Travoy both tows
          and rolls, and nothing that tows can be worn.
        </p>
      </Chapter>

      <Chapter title="One shell, three modes" id="modes">
        <Suggestion title="Switch modes" intro="Only the wheel arms and drawbar move. Everything else stays where the technician packed it.">
          <Seg
            label="Mode"
            options={Object.entries(MODES).map(([v, m]) => ({ value: v, label: m.label }))}
            value={mode}
            onChange={setMode}
          />
          <ModeDiagram mode={mode} />
          <p className="suggest__out" aria-live="polite">
            {MODES[mode].text}
          </p>
          <p className="note">Simplified side view. The shell is 550 × 350 mm: aluminium pan below the 122 mm split line, glass-filled nylon above.</p>
        </Suggestion>
        <p>
          Four concepts were scored against weighted criteria, then re-scored against requirements R1–R8. A lift-shell
          backpack scored highest (3.36) and grew the tow mode and stair wheels. The wheel fold borrows from dinghy
          launching wheels (swing down one-handed, lock both ways) and a folding-table brace (a strut that snaps past
          centre). The strut on the wheel arm, the spring assist, the second lock and all the geometry are mine.
        </p>
      </Chapter>

      <Chapter title="The finding that changed the design" id="lock">
        <LockDemo />
        <p>
          On the v3 print the plunger pin kept missing the ride hole. I put ink on the pin and let it mark the disc: it
          landed <strong>4.8 mm, about 13°, short</strong>. CAD had placed the hole at 90° to the bar, but with two
          120 mm links, a 169.6 mm anchor and a 200 mm arm, the linkage settles at about 77°. No interference check
          could have shown that. v4 moved the hole and added chamfered Ø7.0 latch holes.
        </p>
        <div className="photo-row">
          <figure>
            <div className="photo" style={{ aspectRatio: '3 / 4' }}>
              <img src="/work/dep-ink-transfer.webp" alt="White printed bracket disc with purple ink smudges showing where the plunger pin actually landed, beside the ride hole" loading="lazy" width="900" height="1200" />
            </div>
            <figcaption>The ink test on the v3 disc: purple marks show where the pin really landed.</figcaption>
          </figure>
          <figure>
            <div className="photo" style={{ aspectRatio: '3 / 4' }}>
              <img src="/work/dep-v3-assembled.webp" alt="Hand holding the assembled printed mechanism: bracket disc, arm, plunger, spring and bolts" loading="lazy" width="900" height="1200" />
            </div>
            <figcaption>The v3 mechanism assembled: over-centre strut, extension spring, GN 717 plunger.</figcaption>
          </figure>
        </div>
      </Chapter>

      <Chapter title="Four prints, each fixing the last" id="prototype" wide>
        <BuildTree />
        <details className="as-table">
          <summary>The four prints as a table</summary>
          <div className="table-scroll">
          <table className="data">
            <caption>Full-scale mechanism prints, Bambu X1C, PLA, 0.2 mm layers</caption>
            <thead>
              <tr>
                <th scope="col">Version</th>
                <th scope="col">What changed</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              {VERSIONS.map(([v, c, r]) => (
                <tr key={v}>
                  <th scope="row">{v}</th>
                  <td>{c}</td>
                  <td>{r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </details>
      </Chapter>

      <Chapter title="Tests, planned before testing" id="tests">
        <p>
          Seven tests on v4, with methods and pass marks fixed in advance and everything filmed. Under the module rule,
          nobody’s body weight went on the prototype.
        </p>
        <div className="table-scroll">
          <table className="data">
            <thead>
              <tr>
                <th scope="col">Test</th>
                <th scope="col">Method</th>
                <th scope="col">Result</th>
                <th scope="col">Outcome</th>
              </tr>
            </thead>
            <tbody>
              {TESTS.map(([a, b, c, d]) => (
                <tr key={a}>
                  <th scope="row">{a}</th>
                  <td>{b}</td>
                  <td>{c}</td>
                  <td>{pill(d)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Every untrained user paused at the knee joint, so the next version gets a textured push pad with an arrow, and a
          lock indicator that only lines up when it is locked.
        </p>
      </Chapter>

      <Chapter title="What it proves, and what it doesn’t" id="outcome">
        <p className="callout">
          It meets the two requirements a prototype could test: <b>fast, tool-free mode change</b> and <b>a positive lock
          in every state</b>.
        </p>
        <div className="table-scroll">
          <table className="data">
            <thead>
              <tr>
                <th scope="col">Requirement</th>
                <th scope="col">Target</th>
                <th scope="col">Status</th>
                <th scope="col">Evidence</th>
              </tr>
            </thead>
            <tbody>
              {REQS.map(([a, b, c, d]) => (
                <tr key={a}>
                  <th scope="row">{a}</th>
                  <td>{b}</td>
                  <td>{pill(c)}</td>
                  <td>{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <strong>What I’d do differently:</strong> print a fit coupon first, and plan the tests before finishing the
          CAD. Testing a cheap print taught me more than the model did.
        </p>
        <figure>
          <div className="photo" style={{ aspectRatio: '4 / 3' }}>
            <img src="/work/dep-sketchbook.webp" alt="Sketchbook page: a trolley cabinet with a shutter door, trays, stair-climber wheels and scooter wheels, beside bike sketches" loading="lazy" width="1200" height="900" />
          </div>
          <figcaption>Early sketchbook page: the trolley cabinet with stair-climber wheels, before the shell became a loaf.</figcaption>
        </figure>
      </Chapter>
    </ProjectLayout>
  );
}
