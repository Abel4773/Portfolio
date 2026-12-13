import { useMemo, useState } from 'react';
import { ProjectLayout, Chapter, Suggestion, Seg } from '../../components/ProjectLayout.jsx';
import { ClayRing, JourneyMap } from './nhs-viz.jsx';
import '../../themes/nhs-app.css';

// Team's f4 coding: number of coded segments per theme per participant (P01–P10).
const PEOPLE = [
  { id: 'P01', age: '65–69', med: false },
  { id: 'P02', age: '85–89', med: false },
  { id: 'P03', age: '65–69', med: true },
  { id: 'P04', age: '65–69', med: true },
  { id: 'P05', age: '65–69', med: true },
  { id: 'P06', age: '75–79', med: false },
  { id: 'P07', age: '75–79', med: false },
  { id: 'P08', age: '75–79', med: false },
  { id: 'P09', age: '65–69', med: true },
  { id: 'P10', age: '65–69', med: true },
];
const THEMES = [
  ['Going outside the app (Google, AI, other portals)', [8, 3, 0, 2, 8, 2, 1, 8, 1, 2]],
  ['Not knowing what the app can do', [3, 5, 5, 6, 1, 1, 1, 5, 0, 7]],
  ['Preferring a person, paper or the phone', [5, 5, 3, 2, 2, 2, 2, 3, 0, 0]],
  ['No one to help with the app', [3, 1, 1, 3, 3, 0, 1, 3, 0, 2]],
  ['Long journeys for simple tasks', [8, 11, 2, 2, 4, 1, 0, 7, 0, 0]],
  ['Too much text, clunky navigation', [4, 2, 2, 8, 4, 0, 4, 5, 0, 0]],
  ['Login and authentication friction', [4, 1, 2, 7, 2, 0, 0, 2, 0, 1]],
  ['Missing or confusing records', [2, 1, 2, 6, 4, 0, 0, 2, 2, 0]],
  ['Phones that don’t suit them', [5, 4, 1, 0, 0, 1, 4, 2, 0, 1]],
  ['Jargon and medical anxiety', [7, 0, 11, 8, 4, 2, 0, 2, 0, 0]],
  ['Security and privacy worries', [5, 0, 4, 0, 1, 0, 0, 0, 1, 0]],
];

// Observed tasks (seconds). Only timed attempts are plotted.
const TASKS = {
  A: {
    name: 'Find advice about knee pain',
    runs: [
      ['P01', 332, true],
      ['P02', 233, false],
      ['P03', 259, true],
      ['P06', 123, false],
      ['P07', 114, true],
      ['P08', 313, false],
      ['P09', 64, false],
      ['P10', 61, true],
    ],
  },
  B: {
    name: 'Change the nominated pharmacy',
    runs: [
      ['P02', 71, true],
      ['P07', 159, false],
      ['P08', 28, true],
      ['P09', 58, true],
    ],
  },
};

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function ThemeExplorer() {
  const [group, setGroup] = useState('all');
  const [measure, setMeasure] = useState('reach');
  const cols = PEOPLE.map((p, i) => ({ ...p, i })).filter((p) => group === 'all' || (group === 'med' ? p.med : !p.med));

  const rows = useMemo(
    () =>
      THEMES.map(([name, vals]) => {
        const v = cols.map((c) => vals[c.i]);
        return { name, v, reach: v.filter((x) => x > 0).length, mentions: v.reduce((a, b) => a + b, 0) };
      }).sort((a, b) => b[measure] - a[measure] || b.mentions - a.mentions),
    [group, measure], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const max = Math.max(...THEMES.flatMap(([, v]) => v));
  const top = rows[0];
  const groupName = group === 'all' ? 'all 10 participants' : group === 'med' ? 'the 5 with a medical background' : 'the 5 without one';
  const barMax = measure === 'reach' ? cols.length : Math.max(...rows.map((r) => r.mentions));

  return (
    <Suggestion
      title="Who raised what"
      intro="Each square is one participant’s coded comments on a theme; darker means more. Sort by how many people raised a theme, or by how much they said."
    >
      <div className="explore__controls">
        <Seg
          label="Participants"
          options={[
            { value: 'all', label: 'Everyone' },
            { value: 'med', label: 'Medical background' },
            { value: 'non', label: 'No medical background' },
          ]}
          value={group}
          onChange={setGroup}
        />
        <Seg
          label="Sort by"
          options={[
            { value: 'reach', label: 'People' },
            { value: 'mentions', label: 'Mentions' },
          ]}
          value={measure}
          onChange={setMeasure}
        />
      </div>

      <div className="heat" style={{ "--cols": cols.length }} role="table" aria-label="Coded comments by theme and participant">
        <div className="heat__row heat__row--head" role="row">
          <span role="columnheader" className="heat__name">Theme</span>
          {cols.map((c) => (
            <span role="columnheader" key={c.id} className={`heat__pid ${c.med ? 'is-med' : ''}`} title={`${c.id}, ${c.age}${c.med ? ', medical background' : ''}`}>
              {c.id.slice(1)}
            </span>
          ))}
          <span role="columnheader" className="heat__total">{measure === 'reach' ? 'People' : 'Mentions'}</span>
        </div>
        {rows.map((r) => (
          <div className="heat__row" role="row" key={r.name}>
            <span role="rowheader" className="heat__name">{r.name}</span>
            {r.v.map((x, j) => (
              <span
                role="cell"
                key={cols[j].id}
                className="heat__cell"
                style={{ '--a': x === 0 ? 0 : 0.18 + 0.82 * (x / max) }}
                aria-label={`${cols[j].id}: ${x}`}
              >
                {x > 0 ? x : ''}
              </span>
            ))}
            <span role="cell" className="heat__total">
              <span className="heat__bar" style={{ width: `${(r[measure] / barMax) * 100}%` }} />
              <b>{r[measure]}</b>
            </span>
          </div>
        ))}
      </div>

      <p className="suggest__out" aria-live="polite">
        Among {groupName}, the top theme by {measure === 'reach' ? 'people' : 'mentions'} is <b>{top.name.toLowerCase()}</b>:{' '}
        {measure === 'reach' ? `${top.reach} of ${cols.length} people raised it.` : `${top.mentions} coded comments.`}
      </p>
      <p className="note">Participant numbers run across the top; numbers in squares are coded comments. With five people a group, read the differences as rough patterns.</p>
    </Suggestion>
  );
}

function TaskStrip() {
  const [sel, setSel] = useState(null);
  const W = 600;
  const x = (s) => 40 + (s / 360) * (W - 60);
  return (
    <figure className="tasks">
      <svg viewBox={`0 0 ${W} 200`} role="img" aria-label="Task times for timed attempts. Task A: 8 attempts, 4 completed, average 3 minutes 7 seconds. Task B: 4 attempts, 3 completed, average 1 minute 19 seconds.">
        {[0, 60, 120, 180, 240, 300, 360].map((s) => (
          <g key={s}>
            <line x1={x(s)} x2={x(s)} y1="20" y2="170" stroke="var(--rule)" />
            <text x={x(s)} y="190" textAnchor="middle" className="tasks__tick">
              {s / 60} min
            </text>
          </g>
        ))}
        {Object.entries(TASKS).map(([k, t], row) => {
          const y = 60 + row * 70;
          return (
            <g key={k}>
              <text x="0" y={y - 26} className="tasks__label">
                Task {k}: {t.name}
              </text>
              <line x1={x(0)} x2={x(360)} y1={y} y2={y} stroke="var(--rule-strong)" />
              {t.runs.map(([id, s, ok]) => (
                <circle
                  key={id}
                  cx={x(s)}
                  cy={y}
                  r={sel === `${k}${id}` ? 11 : 8}
                  fill={ok ? 'var(--trance)' : 'var(--lilac)'}
                  stroke="var(--trance)"
                  strokeWidth="3"
                  tabIndex={0}
                  role="button"
                  aria-label={`${id}, task ${k}, ${fmt(s)}, ${ok ? 'completed' : 'not completed'}`}
                  onMouseEnter={() => setSel(`${k}${id}`)}
                  onFocus={() => setSel(`${k}${id}`)}
                  style={{ cursor: 'pointer', transition: 'r 0.2s' }}
                />
              ))}
            </g>
          );
        })}
      </svg>
      <figcaption>
        Filled dots completed the task; open dots didn’t.{' '}
        {sel
          ? (() => {
              const k = sel[0];
              const r = TASKS[k].runs.find(([id]) => `${k}${id}` === sel);
              return `${r[0]}: ${fmt(r[1])}, ${r[2] ? 'completed' : 'not completed'}.`;
            })()
          : 'Point at a dot for the participant.'}{' '}
        Task A averaged 3:07 with 4 of 8 completed; Task B averaged 1:19 with 3 of 4.
      </figcaption>
    </figure>
  );
}

const INSIGHTS = [
  ['Simple tasks become long journeys, so people give up and turn to Google or the phone', 26, 9],
  ['They are digitally capable, but phones don’t suit them: the barrier is the device', 16, 6],
  ['Care is split across apps and portals, so the NHS App can’t be the one place to check', 15, 7],
  ['Records appear without explanation, and alarm or mislead', 15, 5],
  ['Most features go undiscovered because nobody shows people how to use the app', 14, 7],
  ['People accept login friction as the price of security, but it puts them off regular use', 13, 7],
  ['People are mixed about their data but wary of machine advice: trust sits with people', 13, 6],
  ['People use the app to receive things and turn to a person to act on them, because a person feels more certain', 12, 6],
];

export default function NhsApp() {
  return (
    <ProjectLayout
      slug="nhs-app"
      title="The NHS App, aged 65+"
      lede={
        <>
          Older users open the NHS App to <b>read things</b>, and rarely to get things done: nine of ten went outside
          it for their health tasks.
        </>
      }
      meta={[
        ['Module', 'FTRM research methods, Imperial MSc, autumn 2026'],
        ['Team', 'Group project'],
        ['My part', 'A share of the interviews and usability sessions, quantitative and qualitative analysis, onboarding wireframes and a working prototype'],
        ['Methods', 'Semi-structured interviews, observed usability tasks, thematic analysis'],
        ['Sample', '10 NHS App users aged 65+, all retired'],
      ]}
    >
      <Chapter title="The question" id="question">
        <p className="callout">
          How do adults aged 65 and over experience the NHS App’s everyday features, and <b>what stops them using it
          on their own?</b>
        </p>
        <p>
          Ten retired NHS App users, recruited through retirement homes and pensioner forums, did a semi-structured
          interview and then two tasks while we watched; I ran a share of both and worked on the analysis, counting
          and coding alike. Five had worked in healthcare and five had not. The team coded
          the transcripts in f4analyse into 275 segments, 11 themes and 59 sub-themes, then pulled 304 quotes onto a
          FigJam board and grouped them into eight insights.
        </p>
      </Chapter>

      <Chapter title="Where people went instead" id="journeys" wide>
        <JourneyMap />
        <p>
          The app was rarely the end of the road. Pick a participant to see their own detours, weighted by how often
          they came up in their interview.
        </p>
      </Chapter>

      <Chapter title="What people said" id="themes">
        <ThemeExplorer />
        <p>
          Reach and volume tell different stories. Going outside the app and not knowing what it can do came up for
          nine of ten people. Jargon has the third-most comments, but they came mostly from two participants.
          Privacy was the least-raised theme.
        </p>
      </Chapter>

      <Chapter title="What people did" id="tasks">
        <TaskStrip />
        <p>
          Finding advice about knee pain took over three minutes on average, and half of the attempts ended without
          an answer. Several people who were comfortable on a computer struggled on a phone, which is why we put the
          barrier down to the phone itself.
        </p>
      </Chapter>

      <Chapter title="Eight insights" id="insights" wide>
        <ClayRing />
        <details className="as-table">
          <summary>The eight insights as a table</summary>
        <div className="table-scroll">
          <table className="data">
            <thead>
              <tr>
                <th scope="col">Insight</th>
                <th scope="col" className="num">Quotes</th>
                <th scope="col" className="num">People</th>
              </tr>
            </thead>
            <tbody>
              {INSIGHTS.map(([t, q, p]) => (
                <tr key={t}>
                  <th scope="row" style={{ fontWeight: 500 }}>{t}</th>
                  <td className="num">{q}</td>
                  <td className="num">{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </details>
      </Chapter>

      <Chapter title="Onboarding, wireframed and built" id="prototype" wide>
        <p>
          I wireframed the app’s current onboarding flow in Figma: 30 screens, from “Do you have an NHS login?” to
          accepting the conditions of use. Then I turned them into a working, phone-sized prototype for usability
          testing, built on the NHS prototype kit and the NHS App’s own styles, so older users could set up an account
          and prove who they are without handing over anything real.
        </p>
        <figure>
          <div className="photo" style={{ aspectRatio: '1297 / 985' }}>
            <img src="/work/nhs-wireframes.webp" alt="Twelve phone wireframes of NHS App onboarding: app home, do you have an NHS login, set up your login, check your email, login details, mobile number, check your phone, prove who you are, GP surgery details, send a photo of your ID, choose a photo ID type and take a photo" loading="lazy" width="1297" height="985" />
          </div>
          <figcaption>
            Screens 01–12 of 30. <a href="https://www.figma.com/design/mX8UUuiWg8JZvOQ1Y9WovB/NHS-App-onboarding-%E2%80%93-current-flow" target="_blank" rel="noreferrer">All 30 in Figma</a>
          </figcaption>
        </figure>
        <p>Onboarding asks for some of the most sensitive details a person has, so the prototype keeps none of them:</p>
        <ul className="plain-list">
          <li>Every field accepts made-up details, and the facilitator hands participants a fictional set of details to type.</li>
          <li>Passwords, security codes, names, dates of birth, postcodes and NHS Numbers get thrown away the moment the form is sent.</li>
          <li>The ID photo and video screens show a live camera preview but never photograph, record, save or send anything.</li>
          <li>The session log holds the time, a participant code, each page visited and the rule any error broke; it never holds what someone typed.</li>
        </ul>
      </Chapter>

      <Chapter title="Limits" id="limits">
        <ul className="plain-list">
          <li>Ten self-selected people, mostly White British women in central London, so these are patterns that won’t hold for the wider population.</li>
          <li>Everyone already had the app installed, so the sample leans towards people with views on it.</li>
          <li>People described their own tech confidence; we never measured it. Two of the three most confident participants had a medical background, so the groups are confounded.</li>
          <li>We anonymised everyone as P01–P10, and I haven’t reproduced any quotes here.</li>
        </ul>
      </Chapter>
    </ProjectLayout>
  );
}
