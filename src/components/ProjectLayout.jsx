import WakeUp from './WakeUp.jsx';
import { ArrowLeft, ArrowRight, Hand } from './Icons.jsx';
import { Link } from '../lib/router.jsx';
import { PROJECTS } from '../content.jsx';

// Each project page carries its own visual world: `.proj--<slug>` re-points the shared
// tokens (ground, ink, structure, highlight, display face) in src/themes/<slug>.css.
export function ProjectLayout({ slug, title, lede, meta, figure, children }) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return (
    <div className={`proj proj--${slug}`}>
      <section className="proj-hero" aria-labelledby="proj-title">
        <div className={`wrap ${figure ? 'proj-hero__grid' : ''}`}>
          <div className="proj-hero__text">
          <Link to="/#work" className="back">
            <ArrowLeft />
            All work
          </Link>
          <h1 id="proj-title">{title}</h1>
          <p className="proj-hero__lede">{lede}</p>
          <dl className="meta">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          </div>
          {figure && <div className="proj-hero__figure">{figure}</div>}
        </div>
      </section>

      <div className="wrap proj-body">{children}</div>

      <nav className="next-proj" aria-label="Next project">
        <div className="wrap">
          <Link to={`/work/${next.slug}`}>
            <strong>Next: {next.title}</strong>
            <span className="workrow__arrow" aria-hidden="true">
              <ArrowRight />
            </span>
          </Link>
        </div>
      </nav>

      <WakeUp />
    </div>
  );
}

export function Chapter({ title, id, wide = false, children }) {
  return (
    <section className={`chapter ${wide ? 'chapter--wide' : ''}`} aria-labelledby={id}>
      <div className="chapter__head">
        <h2 id={id}>{title}</h2>
      </div>
      <div className="chapter__content">{children}</div>
    </section>
  );
}

// The interactive panel on each project page: "the suggestion".
export function Suggestion({ title, intro, children, label = 'Try it' }) {
  return (
    <div className="suggest" role="group" aria-label={title}>
      <div className="suggest__head">
        <div>
          <h3>{title}</h3>
          {intro && <p>{intro}</p>}
        </div>
        <span className="suggest__badge">
          <Hand />
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}

export function Seg({ options, value, onChange, light = false, label }) {
  return (
    <div className={`seg ${light ? 'seg--light' : ''}`} role="group" aria-label={label}>
      {options.map((o) => {
        const v = typeof o === 'string' ? o : o.value;
        const l = typeof o === 'string' ? o : o.label;
        return (
          <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}>
            {l}
          </button>
        );
      })}
    </div>
  );
}
