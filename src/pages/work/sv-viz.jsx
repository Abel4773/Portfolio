import { useState } from 'react';
import { Seg } from '../../components/ProjectLayout.jsx';

/* ---------- A late-90s window, drawn in HTML ---------- */

export function Win({ title, menu, className = '', tone = 'blue', children, ...rest }) {
  return (
    <div className={`win98 win98--${tone} ${className}`} {...rest}>
      <div className="win98__bar">
        <span className="win98__title">{title}</span>
        <span className="win98__btns" aria-hidden="true">
          <i>_</i>
          <i>□</i>
          <i>×</i>
        </span>
      </div>
      {menu && (
        <div className="win98__menu" aria-hidden="true">
          {menu.map((m) => (
            <span key={m}>
              <u>{m[0]}</u>
              {m.slice(1)}
            </span>
          ))}
        </div>
      )}
      <div className="win98__body">{children}</div>
    </div>
  );
}

/* ---------- Pixel icons, built on a 16-unit grid ---------- */

const px = { shapeRendering: 'crispEdges' };

function Globe() {
  // A pixel disc with blocky land, computed so it stays a true grid.
  const cells = [];
  const land = ['0000000000000000', '0000011000000000', '0001111100110000', '0011111000111000', '0011110000011100', '0001110000001100', '0000111000011110', '0000011100111110', '0000001101111100', '0000000001111000', '0001100000110000', '0011110000000000', '0001111000000000', '0000110000000000', '0000000000000000', '0000000000000000'];
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 16; x++) {
      const d = Math.hypot(x - 7.5, y - 7.5);
      if (d > 7.4) continue;
      const fill = land[y][x] === '1' ? '#2fa52f' : d > 6.3 ? '#1f5fd0' : '#3c8cf0';
      cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />);
    }
  return cells;
}

const ICONS = {
  doc: (
    <>
      <rect x="4" y="1" width="9" height="12" fill="#fff" stroke="#000" strokeWidth="0.6" />
      <rect x="3" y="2" width="9" height="12" fill="#fff" stroke="#000" strokeWidth="0.6" />
      <path d="M2 3h7l2 2v10H2z" fill="#fff" stroke="#000" strokeWidth="0.6" />
      <path d="M9 3v2h2" fill="none" stroke="#000" strokeWidth="0.6" />
      {[7, 9, 11, 13].map((y) => (
        <rect key={y} x="3.5" y={y} width="6" height="0.6" fill="#7a7a7a" />
      ))}
    </>
  ),
  monitor: (
    <>
      <rect x="1" y="1" width="14" height="10" fill="#c3c3c3" stroke="#000" strokeWidth="0.6" />
      <rect x="2.5" y="2.5" width="11" height="7" fill="#000" />
      <path d="M3 6h3v-2h1v4h1v-3h1v1h4" fill="none" stroke="#2bff4a" strokeWidth="0.7" />
      <rect x="0.5" y="12" width="15" height="3" fill="#c3c3c3" stroke="#000" strokeWidth="0.6" />
      <rect x="2" y="13" width="1" height="1" fill="#2bd34a" />
      <rect x="9" y="13.2" width="5" height="0.6" fill="#555" />
    </>
  ),
  cassette: (
    <>
      <rect x="1" y="3" width="14" height="10" fill="#1b1b1b" stroke="#000" strokeWidth="0.6" />
      <rect x="2" y="2" width="14" height="10" fill="#2a2a2a" stroke="#000" strokeWidth="0.6" />
      <rect x="4" y="5" width="9" height="4" fill="#d9d9d9" />
      <rect x="5" y="6" width="2" height="2" fill="#000" />
      <rect x="10" y="6" width="2" height="2" fill="#000" />
    </>
  ),
  trash: (
    <>
      <rect x="2" y="2" width="12" height="2" fill="#bdbdbd" stroke="#000" strokeWidth="0.6" />
      <rect x="6" y="0.8" width="4" height="1.2" fill="#bdbdbd" stroke="#000" strokeWidth="0.5" />
      <path d="M3 4h10l-1 11H4z" fill="#d4d4d4" stroke="#000" strokeWidth="0.6" />
      {[5.5, 8, 10.5].map((x) => (
        <rect key={x} x={x} y="5.5" width="0.8" height="8" fill="#6b6b6b" />
      ))}
    </>
  ),
  globe: <Globe />,
  mic: (
    <>
      <rect x="6" y="1" width="4" height="8" rx="2" fill="#c3c3c3" stroke="#000" strokeWidth="0.6" />
      <path d="M4 7v1a4 4 0 0 0 8 0V7" fill="none" stroke="#000" strokeWidth="0.7" />
      <rect x="7.6" y="12" width="0.8" height="2" fill="#000" />
      <rect x="5" y="14" width="6" height="1" fill="#000" />
    </>
  ),
};

export function PixelIcon({ name, size = 48 }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true" style={px} className="pxicon">
      {ICONS[name]}
    </svg>
  );
}

/* ---------- "Why can't I sign in?": an absurd decision flowchart ---------- */

const BOX = {
  start: { x: 300, y: 10, w: 300, h: 56, t: ['You want to see', 'your music move.'] },
  q1: { x: 330, y: 120, w: 240, h: 56, t: ['Are you Abel?'] },
  in: { x: 650, y: 230, w: 230, h: 64, t: ['Sign in with Spotify.', 'It works.'] },
  q2: { x: 290, y: 230, w: 320, h: 64, t: ['Are you one of the five', 'people on his allow-list?'] },
  q3: { x: 290, y: 360, w: 320, h: 64, t: ['Could he get Spotify’s', 'extended access?'] },
  quit: { x: 660, y: 360, w: 220, h: 56, t: ['Close the tab.'] },
  mic: { x: 290, y: 490, w: 320, h: 56, t: ['Use your microphone instead.'] },
  end: { x: 320, y: 610, w: 260, h: 64, t: ['Absurd listener'], strong: true },
};
const NOTES = [
  { x: 20, y: 128, w: 230, t: 'Premium only (Feb 2026)' },
  { x: 20, y: 244, w: 230, t: 'Five users per app' },
  { x: 20, y: 372, w: 230, t: 'Registered business +' },
  { x: 20, y: 398, w: 230, t: '250,000 monthly users' },
];
const mid = (b, side) => {
  const B = BOX[b];
  if (side === 'b') return [B.x + B.w / 2, B.y + B.h];
  if (side === 't') return [B.x + B.w / 2, B.y];
  if (side === 'r') return [B.x + B.w, B.y + B.h / 2];
  return [B.x, B.y + B.h / 2];
};
const EDGES = [
  { id: 's-q1', pts: [mid('start', 'b'), mid('q1', 't')] },
  { id: 'q1-in', pts: [mid('q1', 'r'), [765, 148], mid('in', 't')], label: 'yes', at: [640, 140] },
  { id: 'q1-q2', pts: [mid('q1', 'b'), mid('q2', 't')], label: 'no', at: [462, 210] },
  { id: 'q2-in', pts: [mid('q2', 'r'), mid('in', 'l')], label: 'yes', at: [630, 254] },
  { id: 'q2-q3', pts: [mid('q2', 'b'), mid('q3', 't')], label: 'no', at: [462, 335] },
  { id: 'q3-quit', pts: [mid('q3', 'r'), mid('quit', 'l')], label: 'giving up', at: [635, 380] },
  { id: 'q3-mic', pts: [mid('q3', 'b'), mid('mic', 't')], label: 'not a business', at: [462, 465] },
  { id: 'quit-mic', pts: [mid('quit', 'b'), [770, 518], mid('mic', 'r')], label: 'rebelling', at: [690, 508] },
  { id: 'mic-end', pts: [mid('mic', 'b'), mid('end', 't')] },
];

export function SignInFlow() {
  const [abel, setAbel] = useState('no');
  const [listed, setListed] = useState('no');
  const lit = new Set(['s-q1']);
  let out;
  if (abel === 'yes') {
    lit.add('q1-in');
    out = 'Sign in with Spotify on the next page. Playback control works in Chrome, Edge or Firefox with a Premium account.';
  } else {
    lit.add('q1-q2');
    if (listed === 'yes') {
      lit.add('q2-in');
      out = 'Sign in with Spotify on the next page. Your account has to be one of the five Abel added in Spotify’s dashboard.';
    } else {
      ['q2-q3', 'q3-mic', 'mic-end'].forEach((e) => lit.add(e));
      out = 'Spotify won’t let you sign in. Use “Try it with your microphone” and play something out loud. The visuals don’t need Spotify.';
    }
  }
  const litBox = new Set(['start']);
  EDGES.forEach((e) => {
    if (lit.has(e.id)) e.id.split('-').forEach((b) => litBox.add(b));
  });

  return (
    <figure className="flow viz">
      <div className="flow__ask">
        <Seg light label="Are you Abel?" options={[{ value: 'yes', label: 'I’m Abel' }, { value: 'no', label: 'I’m not Abel' }]} value={abel} onChange={setAbel} />
        {abel === 'no' && (
          <Seg light label="On the allow-list?" options={[{ value: 'yes', label: 'He added me' }, { value: 'no', label: 'He didn’t' }]} value={listed} onChange={setListed} />
        )}
      </div>
      <svg viewBox="0 0 900 720" aria-hidden="true">
        <defs>
          <marker id="flowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" />
          </marker>
        </defs>
        {EDGES.map((e) => (
          <g key={e.id} className={`flow__edge ${lit.has(e.id) ? 'is-lit' : ''}`}>
            <polyline points={e.pts.map((p) => p.join(',')).join(' ')} markerEnd="url(#flowhead)" />
            {e.label && (
              <text x={e.at[0]} y={e.at[1]} textAnchor="middle">
                {e.label}
              </text>
            )}
          </g>
        ))}
        {NOTES.map((n) => (
          <text key={n.t} x={n.x + n.w - 6} y={n.y + 20} textAnchor="end" className="flow__note">
            {n.t}
          </text>
        ))}
        {Object.entries(BOX).map(([k, b]) => (
          <g key={k} className={`flow__box ${litBox.has(k) ? 'is-lit' : ''} ${b.strong ? 'is-end' : ''}`}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} />
            {b.t.map((line, i) => (
              <text key={line} x={b.x + b.w / 2} y={b.y + b.h / 2 + (i - (b.t.length - 1) / 2) * 22 + 7} textAnchor="middle">
                {line}
              </text>
            ))}
          </g>
        ))}
        <text x="450" y="708" textAnchor="middle" className="flow__quote">
          “One must imagine the visualiser happy.”
        </text>
      </svg>
      <figcaption className="viz__readout" aria-live="polite">
        {out}
      </figcaption>
    </figure>
  );
}

/* ---------- How it got here: a hypertext map of versions and rule changes ---------- */

const NODES = {
  begin: { x: 365, y: 20, t: 'A Beginning', when: 'Aug 2025', info: 'August 2025. I wanted music to be experienced, not just analysed: the look of early-2000s media players, with modern real-time graphics.' },
  v1: { x: 60, y: 160, t: 'v1 WebGL', when: '2025', info: 'Version 1: a hand-built Three.js shader engine generating frequency-reactive geometry. Expressive, but it needed more GPU than most browsers had.' },
  v2: { x: 365, y: 200, t: 'v2 Butterchurn', when: '2025', info: 'Version 2: I moved the visuals to Butterchurn, an open-source WebGL visualiser engine, so it runs on ordinary laptops. It ships 100 presets.' },
  v3: { x: 670, y: 160, t: 'v3 Microphone', when: '2025', info: 'Version 3: Spotify couldn’t feed the visuals live, so they follow live frequency analysis of the microphone. Spotify stays for playback control.' },
  nov: { x: 60, y: 360, t: 'Nov 2024', when: 'Spotify', info: 'November 2024: Spotify closed its Audio Features and Audio Analysis endpoints to new apps, the per-track data a visualiser would want.' },
  feb: { x: 670, y: 360, t: 'Feb 2026', when: 'Spotify', info: 'February 2026: apps in Development Mode need a Premium account and can have five authorised users. Wider access means extended quota, which Spotify reserves for established businesses.' },
  door: { x: 365, y: 440, t: 'This Page', when: 'Dec 2026', info: 'December 2026: the visualiser opens to anyone through the microphone. Spotify sign-in stays with the few accounts I can add, and this page explains why first.' },
};
const NW = 170;
const NH = 74;
// [from, to, label, label dx, label dy]
const LINKS = [
  ['begin', 'v1', 'first intentions'],
  ['v1', 'v2', 'too heavy'],
  ['v2', 'v3', 'needs live data'],
  ['begin', 'v3', 'jump off'],
  ['nov', 'v3', 'analysis closed', -70, 40],
  ['nov', 'feb', 'then'],
  ['feb', 'door', 'five users', 30, 26],
  ['v3', 'door', 'listen anyway'],
];
const centre = (n) => [NODES[n].x + NW / 2, NODES[n].y + NH / 2];
// Clip a line from a's centre to b's centre at b's box edge, so arrowheads land on the window.
function edgePoint(a, b) {
  const [ax, ay] = centre(a);
  const [bx, by] = centre(b);
  const dx = bx - ax;
  const dy = by - ay;
  const s = Math.min((NW / 2 + 4) / Math.abs(dx || 1e-6), (NH / 2 + 4) / Math.abs(dy || 1e-6));
  return [bx - dx * s, by - dy * s];
}

export function HyperMap() {
  const [sel, setSel] = useState('v3');
  return (
    <figure className="hyper viz">
      <svg viewBox="0 0 900 540" role="group" aria-label="Map of how the visualiser changed, and the Spotify rules that changed it">
        <defs>
          <marker id="hyperhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0,1 L10,5 L0,9 L3,5 z" />
          </marker>
        </defs>
        {LINKS.map(([a, b, l, dx = 0, dy = 0]) => {
          const [x1, y1] = centre(a);
          const [x2, y2] = edgePoint(a, b);
          const on = sel === a || sel === b;
          return (
            <g key={a + b} className={`hyper__link ${on ? 'is-lit' : ''}`}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} markerEnd="url(#hyperhead)" />
              <text x={(x1 + x2) / 2 + dx} y={(y1 + y2) / 2 - 6 + dy} textAnchor="middle">
                {l}
              </text>
            </g>
          );
        })}
        {Object.entries(NODES).map(([k, n]) => (
          <g
            key={k}
            transform={`translate(${n.x} ${n.y})`}
            className={`hyper__node ${sel === k ? 'is-sel' : ''}`}
            tabIndex={0}
            role="button"
            aria-pressed={sel === k}
            aria-label={n.info}
            onClick={() => setSel(k)}
            onFocus={() => setSel(k)}
            onMouseEnter={() => setSel(k)}
          >
            <rect width={NW} height={NH} className="hyper__win" />
            <rect width={NW} height="18" className="hyper__bar" />
            {[4, 8, 12].map((y) => (
              <line key={y} x1="4" x2={NW - 4} y1={y + 1.5} y2={y + 1.5} className="hyper__stripe" />
            ))}
            <rect x="10" y="2" width={n.t.length * 9 + 26} height="14" className="hyper__tag" />
            <text x="16" y="14" className="hyper__title">
              ¶ {n.t}
            </text>
            <rect x="14" y="30" width="22" height="14" className="hyper__mini" />
            <rect x="44" y="30" width="22" height="14" className="hyper__mini" />
            <text x={NW - 12} y={NH - 12} textAnchor="end" className="hyper__when">
              {n.when}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="viz__readout" aria-live="polite">
        {NODES[sel].info}
      </figcaption>
    </figure>
  );
}

/* ---------- The rules as a blue pixel block, with words falling out of it ---------- */

// Grid units of 20px. Rectangles that union into one blocky shape.
const BLOCK = [
  [5, 4, 12, 4],
  [3, 6, 14, 5],
  [6, 11, 10, 6],
  [4, 17, 14, 6],
  [8, 23, 8, 6],
  [11, 29, 6, 6],
  [18, 26, 3, 4],
];
const INSIDE = [
  ['premium only', 7, 7],
  ['five users', 9, 10],
  ['250,000', 7, 14],
  ['monthly', 12, 16],
  ['the room is', 6, 20],
  ['the input', 9, 22],
  ['still', 9, 26],
  ['listening', 12, 32],
];
const OUTSIDE = [
  ['l', 2, 3],
  ['i', 4, 2],
  ['s', 19, 8],
  ['t', 21, 11],
  ['e', 20, 15],
  ['n', 2, 24],
  ['a', 4, 31],
  ['n', 6, 34],
  ['y', 22, 21],
  ['w', 1, 14],
  ['a', 8, 37],
  ['y', 20, 36],
];

export function BlueBlock() {
  return (
    <svg viewBox="0 0 480 780" className="block" aria-hidden="true">
      {BLOCK.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x * 20} y={y * 20} width={w * 20} height={h * 20} className="block__fill" />
      ))}
      <rect x="380" y="40" width="60" height="60" className="block__fill" />
      <rect x="220" y="300" width="80" height="20" className="block__hole" />
      <path d="M180 500h60v60h120v20H180z" className="block__hole" />
      {INSIDE.map(([t, x, y]) => (
        <text key={t} x={x * 20} y={y * 20} className="block__in">
          {t}
        </text>
      ))}
      {OUTSIDE.map(([t, x, y], i) => (
        <text key={i} x={x * 20} y={y * 20} className="block__out">
          {t}
        </text>
      ))}
    </svg>
  );
}

/* ---------- Under the hood: the signal path, as wired in the code ---------- */

const STAGES = [
  { id: 'mic', x: 10, y: 40, w: 150, t: ['Microphone'], s: 'getUserMedia', info: 'getUserMedia opens the microphone with echo cancellation, noise suppression and auto-gain all switched off, so music isn’t processed as if it were speech.' },
  { id: 'ctx', x: 200, y: 40, w: 150, t: ['AudioContext'], s: 'MediaStreamSource', info: 'One Web Audio AudioContext carries the stream. Both the analyser and the visual engine hang off the same context, so they hear the same signal.' },
  { id: 'fft', x: 390, y: 40, w: 160, t: ['AnalyserNode'], s: 'FFT 2048', info: 'An AnalyserNode runs a 2048-point FFT every animation frame: 1,024 frequency bins, smoothing 0.8, a −90 to −10 dB window.' },
  { id: 'feat', x: 590, y: 40, w: 170, t: ['Features'], s: 'bands · RMS · beat', info: 'Bass, mid and treble are band averages; volume is RMS of the waveform. A beat is a jump above the recent average (last 20 samples, 200 ms cooldown), and tempo comes from the gaps between beats.' },
  { id: 'ui', x: 800, y: 40, w: 140, t: ['React UI'], s: 'meters · status', info: 'The features drive React state: the XP-style level meters, beat flashes and status windows.' },
  { id: 'bc', x: 390, y: 170, w: 160, t: ['Butterchurn'], s: 'WebGL · mesh 32×24', info: 'Butterchurn, a WebGL visual engine, is connected to the same audio node. It warps a 32×24 mesh every frame, with pixel ratio capped at 2 for ordinary GPUs.' },
  { id: 'cv', x: 590, y: 170, w: 170, t: ['Canvas'], s: '100 presets', info: 'It renders full-screen to a canvas. 100 presets load from a CDN, and switching cross-fades over one to two seconds.' },
  { id: 'auth', x: 10, y: 300, w: 150, t: ['Spotify login'], s: 'OAuth + PKCE', info: 'Login is OAuth authorisation code with PKCE (S256): no server and no client secret. The token lives in the browser.' },
  { id: 'sdk', x: 200, y: 300, w: 150, t: ['Playback SDK'], s: 'Connect device', info: 'The Web Playback SDK turns the tab into a Spotify Connect device you can transfer playback to. It needs Premium and a browser with Widevine DRM.' },
  { id: 'spk', x: 390, y: 300, w: 160, t: ['Speakers'], s: 'out loud', info: 'Spotify’s audio comes out of the speakers… and back in through the microphone. Spotify never hands the visuals its audio directly; the room does.' },
];
const WIRES = [
  ['mic', 'ctx'],
  ['ctx', 'fft'],
  ['fft', 'feat'],
  ['feat', 'ui'],
  ['fft', 'bc', 'connectAudio'],
  ['bc', 'cv'],
  ['auth', 'sdk'],
  ['sdk', 'spk'],
  ['spk', 'mic', 'the room'],
];
const SH = 76;

export function SignalPath() {
  const [sel, setSel] = useState('fft');
  const S = Object.fromEntries(STAGES.map((s) => [s.id, s]));
  const port = (s, side) =>
    side === 'r' ? [s.x + s.w, s.y + SH / 2] : side === 'l' ? [s.x, s.y + SH / 2] : side === 'b' ? [s.x + s.w / 2, s.y + SH] : [s.x + s.w / 2, s.y];
  const path = (a, b) => {
    const A = S[a];
    const B = S[b];
    if (a === 'spk' && b === 'mic') {
      const [x1, y1] = port(A, 'b');
      const [x2, y2] = port(B, 'b');
      return `M${x1},${y1} V${y1 + 34} H180 V${y2 + 26} H${x2} V${y2 + 4}`;
    }
    if (B.y > A.y) {
      const [, y1] = port(A, 'b');
      const [x2, y2] = port(B, 't');
      return `M${x2},${y1} V${y2}`;
    }
    const [x1, y1] = port(A, 'r');
    const [x2] = port(B, 'l');
    return `M${x1},${y1} H${x2}`;
  };
  return (
    <figure className="signal viz">
      <svg viewBox="0 0 950 430" role="group" aria-label="The signal path, from microphone to canvas, and how Spotify fits in">
        <defs>
          <marker id="sighead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" />
          </marker>
        </defs>
        <text x="10" y="22" className="signal__lane">Visuals: everything runs in the browser</text>
        <text x="940" y="284" textAnchor="end" className="signal__lane">Playback: Spotify, for allow-listed accounts</text>
        {WIRES.map(([a, b, l]) => (
          <g key={a + b} className={`signal__wire ${sel === a || sel === b ? 'is-lit' : ''} ${a === 'spk' ? 'is-loop' : ''}`}>
            <path d={path(a, b)} markerEnd="url(#sighead)" />
            {l && (
              <text
                x={a === 'spk' ? 300 : (port(S[a], 'r')[0] + port(S[b], 'l')[0]) / 2}
                y={a === 'spk' ? 402 : a === 'fft' ? 150 : S[a].y + SH / 2 - 8}
                textAnchor="middle"
              >
                {l}
              </text>
            )}
          </g>
        ))}
        {STAGES.map((s) => (
          <g
            key={s.id}
            transform={`translate(${s.x} ${s.y})`}
            className={`signal__stage ${sel === s.id ? 'is-sel' : ''}`}
            tabIndex={0}
            role="button"
            aria-pressed={sel === s.id}
            aria-label={`${s.t[0]}: ${s.info}`}
            onClick={() => setSel(s.id)}
            onFocus={() => setSel(s.id)}
            onMouseEnter={() => setSel(s.id)}
          >
            <rect width={s.w} height={SH} className="signal__box" />
            <rect width={s.w} height="20" className="signal__bar" />
            <text x="8" y="15" className="signal__name">
              {s.t[0]}
            </text>
            <text x="8" y="50" className="signal__sub">
              {s.s}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="viz__readout" aria-live="polite">
        <b>{S[sel].t[0]}.</b> {S[sel].info}
      </figcaption>
    </figure>
  );
}

/* ---------- Where the bands sit in the FFT ---------- */

const RATE = 44100;
const BIN_HZ = RATE / 2048; // ≈ 21.5 Hz per bin
const BANDS = [
  { k: 'bass', from: 0, to: 10, c: 'var(--sv-blue)' },
  { k: 'mid', from: 10, to: 140, c: 'var(--sv-green)' },
  { k: 'treble', from: 140, to: 255, c: 'var(--sv-amber)' },
];

export function BinRuler() {
  const [bin, setBin] = useState(6);
  const band = BANDS.find((b) => bin >= b.from && bin < b.to);
  const hz = (b) => Math.round(b * BIN_HZ);
  const W = 900;
  const x = (b) => (b / 1024) * W;
  return (
    <figure className="bins viz">
      <svg viewBox={`0 0 ${W} 120`} aria-hidden="true">
        <rect x="0" y="30" width={W} height="40" className="bins__all" />
        {BANDS.map((b) => (
          <rect key={b.k} x={x(b.from)} y="30" width={x(b.to) - x(b.from)} height="40" style={{ fill: b.c }} />
        ))}
        <line x1={x(bin)} x2={x(bin)} y1="20" y2="80" className="bins__cursor" />
        {[0, 256, 512, 768, 1024].map((t) => (
          <text key={t} x={x(t)} y="98" textAnchor={t === 0 ? 'start' : t === 1024 ? 'end' : 'middle'} className="bins__tick">
            bin {t} · {(t * BIN_HZ / 1000).toFixed(1)} kHz
          </text>
        ))}
        <text x={x(600)} y="56" textAnchor="middle" className="bins__unused">
          bins 255–1,023: analysed, not used
        </text>
      </svg>
      <div className="range">
        <label htmlFor="bin">
          FFT bin <output htmlFor="bin">{bin}</output>
        </label>
        <input id="bin" type="range" min="0" max="1023" step="1" value={bin} onChange={(e) => setBin(+e.target.value)} />
      </div>
      <figcaption className="viz__readout" aria-live="polite">
        Bin {bin} covers about <b>{hz(bin)}–{hz(bin + 1)} Hz</b>
        {band ? (
          <>
            , part of the <b>{band.k}</b> band ({hz(band.from)}–{hz(band.to)} Hz).
          </>
        ) : (
          <>. Nothing reads it: the bands stop at bin 255, about 5.5 kHz, where most of a song’s energy has already been.</>
        )}{' '}
        At a 44.1 kHz sample rate each bin is 44,100 ÷ 2,048 ≈ 21.5 Hz wide; on 48 kHz hardware the bands sit a little higher.
      </figcaption>
    </figure>
  );
}
