import Trance from '../components/Trance.jsx';
import SkillFaces from '../components/SkillFaces.jsx';
import WakeUp from '../components/WakeUp.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { Link } from '../lib/router.jsx';
import { PROJECTS, ARCHIVE, FACTS, TOOLKIT, SKILL_FACES } from '../content.jsx';

export default function Home() {
  return (
    <>
      <Trance />

      <section className="work" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="work-title">Snapped out of it? Here’s the work.</h2>
            <p>
              Four MSc projects from this term, each with something to try. Earlier work further down.
            </p>
          </div>

          <ol className="worklist">
            {PROJECTS.map((p) => (
              <li className="workrow" key={p.slug}>
                <Link className="workrow__link" to={`/work/${p.slug}`}>
                  <div className="workrow__title">
                    <h3>{p.title}</h3>
                    <p className="workrow__meta">{p.meta}</p>
                  </div>
                  <p className="workrow__finding">{p.finding}</p>
                  <div className="workrow__arrow" aria-hidden="true">
                    <ArrowRight />
                  </div>
                </Link>
              </li>
            ))}
          </ol>

          <div className="archive">
            <h3>Earlier work</h3>
            <ul className="archive__list">
              {ARCHIVE.map((a) => (
                <li className="archive__item" key={a.title}>
                  <h4>
                    {a.title}
                    {a.status && <span className="status">{a.status}</span>}
                  </h4>
                  <p>
                    {a.year}. {a.text}
                  </p>
                  <div className="archive__links">
                    {a.links.map((l) => (
                      <a key={l.label} href={l.href} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                        {l.label}
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="person" id="about" aria-labelledby="about-title">
        <div className="wrap person__grid">
          <div className="portrait">
            <img src="/profile.jpeg" alt="Portrait of Abel Habtu" width="420" height="525" loading="lazy" />
          </div>
          <div>
            <h2 id="about-title">I learned how things break before I learned how to design them.</h2>
            <p className="person__lede">
              Three years in a data centre and a cybersecurity degree taught me to look for the failure first.{' '}
              <strong>Behaviour science is the same habit, pointed at people</strong>: why someone hesitates at a
              knee joint, gives up on an app, or shares data they later regret. I work from interviews, tests and
              numbers, then make the thing.
            </p>
            <dl className="facts">
              {FACTS.map((f) => (
                <div className="fact" key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="wrap toolkit" aria-labelledby="toolkit-title">
        <div className="toolkit__head">
          <h2 id="toolkit-title">What I work with</h2>
          <p>
            Each skill pulls on the face. The further it stretches, the more of my work leans on it. Hover a face, or
            tab to a skill, and it relaxes.
          </p>
        </div>
        <SkillFaces groups={SKILL_FACES} />
        <details className="as-table toolkit__list">
          <summary>Show as a list</summary>
          <div className="toolkit__cols">
            {TOOLKIT.map((t) => (
              <div key={t.h}>
                <h3>{t.h}</h3>
                <ul>
                  {t.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </section>

      <WakeUp />
    </>
  );
}
