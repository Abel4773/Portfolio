import { useMemo, useState } from 'react';
import { ProjectLayout, Chapter, Suggestion, Seg } from '../../components/ProjectLayout.jsx';
import data from '../../data/speechiness.json';

/* ---------- Central limit theorem, on real speechiness values ---------- */

const BINS = 40;
const LO = 0;
const HI = 0.5;

function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function histogram(values) {
  const h = new Array(BINS).fill(0);
  for (const v of values) {
    const i = Math.floor(((v - LO) / (HI - LO)) * BINS);
    if (i >= 0 && i < BINS) h[i]++;
    else if (i >= BINS) h[BINS - 1]++;
  }
  return h;
}

function Hist({ counts, label, mean }) {
  const max = Math.max(...counts);
  const W = 560;
  const H = 150;
  const bw = W / BINS;
  const mx = ((mean - LO) / (HI - LO)) * W;
  return (
    <svg viewBox={`0 0 ${W} ${H + 24}`} className="hist" role="img" aria-label={label}>
      {counts.map((c, i) => (
        <rect key={i} x={i * bw + 1} width={bw - 2} y={H - (c / max) * H} height={(c / max) * H} rx="2" />
      ))}
      <line x1={mx} x2={mx} y1="0" y2={H} className="hist__mean" />
      {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((t) => (
        <text key={t} x={(t / HI) * W} y={H + 18} textAnchor={t === 0 ? 'start' : t === 0.5 ? 'end' : 'middle'}>
          {t.toFixed(1)}
        </text>
      ))}
    </svg>
  );
}

function CltSim() {
  const [n, setN] = useState(10);
  const [seed, setSeed] = useState(1);
  const s = data.sample;

  const { means, se } = useMemo(() => {
    const rnd = mulberry32(seed * 7919 + n);
    const out = [];
    for (let k = 0; k < 2000; k++) {
      let sum = 0;
      for (let j = 0; j < n; j++) sum += s[Math.floor(rnd() * s.length)];
      out.push(sum / n);
    }
    const m = out.reduce((a, b) => a + b, 0) / out.length;
    const sd = Math.sqrt(out.reduce((a, b) => a + (b - m) ** 2, 0) / (out.length - 1));
    return { means: out, se: sd };
  }, [n, seed, s]);

  const raw = useMemo(() => histogram(s), [s]);
  const theory = data.sd / Math.sqrt(n);

  return (
    <Suggestion
      title="Make a skewed variable behave"
      intro="Speechiness is badly skewed: most songs near zero, a long tail of spoken-word tracks. Average 2,000 random samples of size n and watch the means pull into a bell."
    >
      <div className="clt">
        <figure>
          <Hist counts={raw} mean={data.mean} label="Distribution of speechiness for 4,000 real tracks, heavily right-skewed" />
          <figcaption className="clt__cap">4,000 real tracks (of 176,773). Skew 3.10; values above 0.5 sit in the last bar.</figcaption>
        </figure>
        <figure>
          <Hist counts={histogram(means)} mean={data.mean} label={`Distribution of 2,000 sample means at n = ${n}`} />
          <figcaption className="clt__cap">2,000 sample means, n = {n}.</figcaption>
        </figure>
      </div>
      <div className="explore__controls">
        <Seg
          label="Sample size"
          options={[10, 50, 200].map((v) => ({ value: v, label: `n = ${v}` }))}
          value={n}
          onChange={setN}
        />
        <button type="button" className="btn btn--ghost-light" onClick={() => setSeed((x) => x + 1)}>
          Draw again
        </button>
      </div>
      <p className="suggest__out" aria-live="polite">
        Spread of the means: <b>{se.toFixed(4)}</b>. Theory says σ/√n = {theory.toFixed(4)}. Quadruple n and the
        spread halves.
      </p>
      <p className="note">Simulated live in your browser from a random sample of the dataset. The report’s values: 0.0627, 0.0286, 0.0143.</p>
    </Suggestion>
  );
}

/* ---------- Significance versus effect size ---------- */

const D = 0.043;
function normalP(z) {
  // two-sided p from z (Abramowitz–Stegun approximation)
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return 2 * p;
}

function SigSlider() {
  const [exp, setExp] = useState(Math.log10(176773)); // log10 of total tracks: starts at the real study size
  const N = Math.round(10 ** exp);
  const t = D * Math.sqrt((N / 2) * (N / 2) / N);
  const p = normalP(t);
  const sig = p < 0.05;
  return (
    <Suggestion
      title="Same effect, different verdict"
      intro="Keep the tiny real effect (d = 0.043) and change only how many songs you have. Watch the p-value cross the line while the effect stays exactly as small."
    >
      <div className="range">
        <label htmlFor="ntracks">
          Tracks in the study <output htmlFor="ntracks">{N.toLocaleString('en-GB')}</output>
        </label>
        <input id="ntracks" type="range" min="2" max="5.3" step="0.01" value={exp} onChange={(e) => setExp(+e.target.value)} />
      </div>
      <div className="sig">
        <div>
          <span className="sig__k">Effect size</span>
          <span className="sig__v">d = 0.043</span>
          <span className="sig__note">negligible, always</span>
        </div>
        <div>
          <span className="sig__k">t</span>
          <span className="sig__v">{t.toFixed(2)}</span>
        </div>
        <div className={sig ? 'is-sig' : ''}>
          <span className="sig__k">p</span>
          <span className="sig__v">{p < 0.001 ? '< 0.001' : p.toFixed(3)}</span>
          <span className="sig__note">{sig ? 'significant' : 'not significant'}</span>
        </div>
      </div>
      <p className="suggest__out" aria-live="polite">
        {sig ? (
          <>
            At {N.toLocaleString('en-GB')} tracks the result is <b>significant</b>. The songs are no more different than
            before.
          </>
        ) : (
          <>At {N.toLocaleString('en-GB')} tracks, the same difference is not significant.</>
        )}
      </p>
      <p className="note">Equal-sized groups assumed; t ≈ d·√(n₁n₂ / (n₁ + n₂)), two-sided p from the normal approximation.</p>
    </Suggestion>
  );
}

/* ---------- Regression ---------- */

const COEFS = [
  ['Danceability', 18.4],
  ['Energy', -1.22],
  ['Valence (positivity)', -12.25],
  ['Acousticness', -17.41],
];
const RESAMPLE = [
  ['50 tracks', 14.2],
  ['200 tracks', 2.0],
  ['1,000 tracks', 0],
];

export default function HappySongs() {
  return (
    <ProjectLayout
      slug="happy-songs"
      title="Do happy songs win?"
      lede={
        <>
          Across 176,773 tracks, positive-sounding songs were more popular by <b>under one point</b>: significant, and
          negligible.
        </>
      }
      meta={[
        ['Module', 'Inferential statistics, Imperial MSc, autumn 2026'],
        ['Role', 'Individual'],
        ['Data', 'Ultimate Spotify Tracks DB: 232,725 rows, 176,773 after removing duplicates'],
        ['Tools', 'Python: pandas, SciPy, statsmodels, seaborn'],
      ]}
    >
      <Chapter title="The question" id="question">
        <p className="callout">
          Does a song’s mood predict how popular it is? <b>And does a big dataset make small effects look important?</b>
        </p>
        <p>
          I cleaned a public Spotify dataset of audio features, removed tracks listed under several genres, and
          worked through sampling, hypothesis tests, correlation and regression, checking assumptions at each step.
        </p>
      </Chapter>

      <Chapter title="Why averages behave" id="clt">
        <CltSim />
      </Chapter>

      <Chapter title="Significant is not the same as big" id="effect">
        <p className="callout">
          Positive songs averaged 36.84 popularity, negative ones 36.09. t = 8.86, p &lt; 0.001, but <b>d = 0.043</b>.
        </p>
        <SigSlider />
        <p>
          A second test, major versus minor key on valence, wasn’t significant (t = 1.22, p = 0.111). Genre matters far
          more than mood: genre means run from 4.25 for children’s music to 66.59 for pop. Dropping zero-popularity
          tracks doubles the effect to d = 0.093, which is still negligible.
        </p>
      </Chapter>

      <Chapter title="What predicts popularity" id="regression">
        <div className="coef" role="img" aria-label="Regression coefficients: danceability plus 18.4, energy minus 1.22, valence minus 12.25, acousticness minus 17.41">
          {COEFS.map(([k, v]) => (
            <div className="coef__row" key={k}>
              <span className="coef__label">{k}</span>
              <span className="coef__axis">
                <span
                  className={`coef__bar ${v < 0 ? 'is-neg' : ''}`}
                  style={{ width: `${(Math.abs(v) / 20) * 50}%`, [v < 0 ? 'right' : 'left']: '50%' }}
                />
              </span>
              <b className="coef__val">{v > 0 ? `+${v}` : v}</b>
            </div>
          ))}
        </div>
        <p>
          Holding the other features fixed, happier-sounding songs were <strong>less</strong> popular, the opposite of
          the raw comparison. The four features explain 16% of the variation (R² = 0.162). Energy is tangled up with
          loudness (r = 0.825) and acousticness (r = −0.730), so its own coefficient is unstable.
        </p>
        <div className="table-scroll">
          <table className="data">
            <caption>How often the valence coefficient comes out with the wrong sign, resampling smaller studies</caption>
            <thead>
              <tr>
                <th scope="col">Study size</th>
                <th scope="col" className="num">Wrong sign</th>
              </tr>
            </thead>
            <tbody>
              {RESAMPLE.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td className="num">{v}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Chapter>

      <Chapter title="What I took from it" id="takeaway">
        <ul className="plain-list">
          <li>Report effect sizes next to every p-value. With enough rows, everything is significant.</li>
          <li>A raw difference and a controlled one can point in opposite directions.</li>
          <li>Popularity is a snapshot from one moment and genre labels overlap, so this is association, not cause.</li>
        </ul>
      </Chapter>
    </ProjectLayout>
  );
}
