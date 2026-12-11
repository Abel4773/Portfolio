import { useState } from 'react';
import { ProjectLayout, Chapter, Suggestion, Seg } from '../../components/ProjectLayout.jsx';
import { Reset, Plus, Minus } from '../../components/Icons.jsx';
import { PhoneMap, RecipientTower } from './redi-viz.jsx';
import '@fontsource-variable/fraunces/standard.css';
import '../../themes/crash-data.css';

// Survey (n = 25; eBike company n = 8): share choosing each access level, plus average (0–99 scale).
// Card sort (9 interviewees): Y = yes, D = it depends, N = no, '-' = not applicable.
const RECIPIENTS = [
  { name: '999 / ambulance', dist: [0, 20, 20, 60], avg: 79, sort: 'YYYYYDYYY' },
  { name: 'A&E / trauma team', dist: [4, 16, 16, 64], avg: 79, sort: 'DYNYNDYYN' },
  { name: 'Emergency contact / family', dist: [16, 28, 20, 36], avg: 58, sort: 'YYYDYDYYY' },
  { name: 'Police', dist: [16, 40, 20, 24], avg: 50, sort: 'NDNDNNYDD' },
  { name: 'Insurer', dist: [52, 24, 8, 16], avg: 29, sort: 'DNNDNDNYY' },
  { name: 'Transport authority (TfL)', dist: [52, 28, 8, 12], avg: 26, sort: 'NNDNYNNDN' },
  { name: 'eBike / eScooter company', dist: [50, 38, 12, 0], avg: 21, sort: 'N------DD', note: 'asked of e-bike and e-scooter users only (n = 8)' },
];
const LEVELS = ['No access', 'Little', 'Some', 'Full access'];
const PEOPLE = ['Cyclist', 'Cyclist', 'Scooter rider', 'E-bike rider', 'Delivery driver', 'Driver', 'Driver', 'Delivery driver', 'Delivery driver'];
const SORT_LABEL = { Y: 'Yes', D: 'It depends', N: 'No', '-': 'Not applicable' };

function RecipientExplorer() {
  const [sel, setSel] = useState(0);
  const r = RECIPIENTS[sel];
  const count = (c) => [...r.sort].filter((x) => x === c).length;
  return (
    <Suggestion
      title="Hand over the data"
      intro="Pick a block: who receives your data after a crash. Block height is average support from the survey; the dots are the nine people we interviewed."
    >
      <div className="recip">
        <RecipientTower recipients={RECIPIENTS} sel={sel} onSel={setSel} />
        <div className="recip__detail">
          <p className="recip__score">
            <b>{r.avg}</b>
            <span>/ 99 average support</span>
          </p>
          <div className="stack" aria-label={`Survey: ${r.dist.map((d, i) => `${LEVELS[i]} ${d}%`).join(', ')}`} role="img">
            {r.dist.map((d, i) =>
              d > 0 ? (
                <span key={i} className={`stack__seg stack__seg--${i}`} style={{ flexGrow: d }}>
                  {d >= 12 ? `${d}%` : ''}
                </span>
              ) : null,
            )}
          </div>
          <div className="stack__legend" aria-hidden="true">
            {LEVELS.map((l, i) => (
              <span key={l}>
                <i className={`stack__seg--${i}`} />
                {l}
              </span>
            ))}
          </div>
          <ul className="dots" aria-label="Interview card sort">
            {[...r.sort].map((c, i) => (
              <li key={i} className={`dot dot--${c === '-' ? 'na' : c}`} title={`${PEOPLE[i]}: ${SORT_LABEL[c]}`}>
                <span className="sr-only">
                  {PEOPLE[i]}: {SORT_LABEL[c]}
                </span>
              </li>
            ))}
          </ul>
          <p className="suggest__out" aria-live="polite">
            In interviews: <b>{count('Y')} yes</b>, {count('D')} “it depends”, {count('N')} no
            {count('-') ? `, ${count('-')} not applicable` : ''}.{r.note ? ` Survey ${r.note}.` : ''}
          </p>
        </div>
      </div>
      <p className="note">Filled dot: yes. Half dot: it depends. Empty: no. Dashed: not applicable.</p>
    </Suggestion>
  );
}

const VALUES = [
  ['help', 'Fast, accurate help'],
  ['control', 'Control over my data'],
  ['storage', 'Short storage'],
  ['blame', 'Not being blamed'],
  ['riders', 'Helping other riders'],
];
const DRIVERS = {
  DD2: { r1: [5, 2, 0, 1, 2], r2: [5, 2, 1, 1, 1] },
  DD3: { r1: [4, 1, 1, 2, 2], r2: [1, 2, 3, 2, 2] },
};
const BUDGET = 10;
const TONES = ['red', 'navy', 'sky', 'blush', 'cream'];
const toItems = (arr) => VALUES.map(([k, label], i) => ({ key: k, name: label, value: arr[i], display: arr[i], tone: TONES[i] }));

function TokenBudget() {
  const [round, setRound] = useState('r1');
  const [mine, setMine] = useState({ r1: [0, 0, 0, 0, 0], r2: [0, 0, 0, 0, 0] });
  const alloc = mine[round];
  const left = BUDGET - alloc.reduce((a, b) => a + b, 0);
  const set = (i, d) =>
    setMine((m) => {
      const a = [...m[round]];
      const nv = a[i] + d;
      if (nv < 0 || (d > 0 && left <= 0)) return m;
      a[i] = nv;
      return { ...m, [round]: a };
    });

  const done = left === 0;
  const helpShift = mine.r2[0] - mine.r1[0];

  return (
    <Suggestion
      title="Spend ten tokens"
      intro="The task I designed for the interviews. Give ten tokens to what matters most if your crash data is shared. Then play round two, where your delivery platform can also see the data."
    >
      <Seg
        label="Round"
        options={[
          { value: 'r1', label: 'Round 1: emergency services only' },
          { value: 'r2', label: 'Round 2: the platform can see it' },
        ]}
        value={round}
        onChange={setRound}
      />
      <div className="phones" aria-live="polite">
        <PhoneMap items={toItems(alloc)} title="You" empty="10 tokens to spend" width={200} label={`Your tokens: ${VALUES.map(([, l], i) => `${l} ${alloc[i]}`).join(', ')}`} />
        {['DD2', 'DD3'].map((d) => (
          <PhoneMap key={d} items={toItems(DRIVERS[d][round])} title={d} width={200} label={`${d}: ${VALUES.map(([, l], i) => `${l} ${DRIVERS[d][round][i]}`).join(', ')}`} />
        ))}
      </div>
      <div className="tokens">
        <div className="tokens__head" aria-hidden="true">
          <span />
          <span>You</span>
          <span>DD2</span>
          <span>DD3</span>
        </div>
        {VALUES.map(([k, label], i) => (
          <div className="tokens__row" key={k}>
            <span className="tokens__label">{label}</span>
            <span className="tokens__mine">
              <button type="button" className="tok-btn" onClick={() => set(i, -1)} aria-label={`Remove a token from ${label}`} disabled={alloc[i] === 0}>
                <Minus />
              </button>
              <span className="pips" aria-label={`${alloc[i]} tokens`}>
                {Array.from({ length: alloc[i] }, (_, j) => (
                  <i key={j} />
                ))}
                <b>{alloc[i]}</b>
              </span>
              <button type="button" className="tok-btn" onClick={() => set(i, 1)} aria-label={`Add a token to ${label}`} disabled={left === 0}>
                <Plus />
              </button>
            </span>
            {['DD2', 'DD3'].map((d) => (
              <span key={d} className="tokens__their" aria-label={`${d}: ${DRIVERS[d][round][i]}`}>
                {DRIVERS[d][round][i]}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="tokens__foot">
        <p className="suggest__out" aria-live="polite">
          {!done ? (
            <>
              <b>{left}</b> {left === 1 ? 'token' : 'tokens'} left to spend.
            </>
          ) : round === 'r1' ? (
            <>All spent. Now switch to round two and see whether anything moves.</>
          ) : (
            <>
              Your “fast help” went from {mine.r1[0]} to {mine.r2[0]}
              {helpShift < 0 ? ', the same direction as DD3' : ''}. DD3’s fell from <b>4 to 1</b> once the platform
              could see the data; DD2 barely changed.
            </>
          )}
        </p>
        <button type="button" className="btn btn--ghost-light" onClick={() => setMine((m) => ({ ...m, [round]: [0, 0, 0, 0, 0] }))}>
          <Reset />
          Reset round
        </button>
      </div>
      <p className="note">DD2 and DD3 are two delivery drivers I interviewed; both are anonymised.</p>
    </Suggestion>
  );
}

const PURPOSES = [
  ['University brain-injury researchers', 92, 'navy'],
  ['Designing safer helmets, bikes or roads', 84, 'navy'],
  ['My GP planning my recovery', 84, 'cream'],
  ['Police investigating fault', 56, 'red'],
  ['Training an AI to help paramedics', 52, 'sky'],
  ['A recovery app or chatbot', 28, 'cream'],
  ['A vehicle company improving or advertising', 16, 'red'],
  ['Insurers setting prices', 12, 'red'],
];
const purposeItems = PURPOSES.map(([name, v, tone]) => ({ key: name, name, value: v, display: `${v}%`, tone }));

export default function CrashData() {
  return (
    <ProjectLayout
      slug="crash-data"
      title="Who gets your crash data?"
      figure={
        <PhoneMap
          big
          width={300}
          items={purposeItems}
          title="What should it be used for? Share of 25 road users who agreed. Navy: public benefit. Cream: your own care. Red: enforcement and commerce."
          label={`Treemap of uses for crash data: ${PURPOSES.map(([n, v]) => `${n} ${v}%`).join(', ')}`}
        />
      }
      lede={
        <>
          Road users back sharing that helps them <b>in the moment</b>, and want everything else anonymous, minimal and
          short-lived.
        </>
      }
      meta={[
        ['Module', 'REDI values research, Imperial MSc, autumn 2026'],
        ['Team', 'Group project for a head-injury research programme'],
        ['My part', 'Stakeholder map, value tensions, crash visuals, 4 interviews, the token task'],
        ['Methods', 'Survey (n = 27), card sort (9), interviews, value-token budgets'],
      ]}
    >
      <Chapter title="The question" id="question">
        <p className="callout">
          Helmets and phones can now detect a crash and send data. <b>Who should get it, and for what?</b>
        </p>
        <p>
          We mapped fifteen stakeholders, then asked cyclists, e-bike and scooter riders, drivers and delivery drivers.
          I wrote the first stakeholder analysis, power/interest grid and value tension grid, built the crash
          visuals used in the survey, recruited five participants and interviewed four. Only 55% of respondents knew
          crash detection already existed on their phones.
        </p>
      </Chapter>

      <Chapter title="Who should see it" id="recipients" wide>
        <RecipientExplorer />
        <p>
          Support falls off as the recipient gets further from immediate care. Police split people the most: the same
          data that proves you weren’t at fault can prove you were.
        </p>
      </Chapter>

      <Chapter title="What it should be used for" id="purposes">
        <ul className="bars" aria-label="Support for each use of crash data, n = 25">
          {PURPOSES.map(([p, v]) => (
            <li key={p}>
              <span className="bars__label">{p}</span>
              <span className="bars__track">
                <span className="bars__fill" style={{ width: `${v}%` }} />
              </span>
              <b className="bars__val">{v}%</b>
            </li>
          ))}
        </ul>
        <p>
          Research and safety design win near-unanimous support. Commercial uses barely register. People would let
          researchers have the data years later, but not an insurer next week.
        </p>
      </Chapter>

      <Chapter title="When the platform is watching" id="tokens">
        <TokenBudget />
        <p>
          The token task makes trade-offs visible that a survey flattens. When one driver learned the platform could
          see the data, fast help stopped being the priority and short storage took over: the fear of being
          penalised outweighed the benefit of being found.
        </p>
      </Chapter>

      <Chapter title="What we recommended" id="recommend">
        <ul className="plain-list">
          <li>Share with emergency care by default, with nothing else attached.</li>
          <li>Anonymise and minimise anything that leaves the hospital; delete raw data after about a month.</li>
          <li>Ask for consent later, once the person can actually give it; at the roadside they often can’t.</li>
          <li>Keep employers and insurers out unless the rider opts in.</li>
        </ul>
        <p>Small, self-selected samples, so read these as directions for design; they don’t estimate anything for the wider population.</p>
      </Chapter>
    </ProjectLayout>
  );
}
