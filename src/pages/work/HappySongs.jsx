import { useState } from 'react';
import { ProjectLayout, Chapter, Suggestion, Seg } from '../../components/ProjectLayout.jsx';
import { Ridges, ForkTree } from './stats-viz.jsx';
import '../../themes/happy-songs.css';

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
      figure={<ForkTree />}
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

      <Chapter title="Why averages behave" id="clt" wide>
        <p>
          Speechiness is badly skewed: most songs sit near zero, with a long tail of spoken-word tracks. Average
          random samples of it and the means pull into a bell that narrows as the samples grow.
        </p>
        <Ridges />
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
