import { useRef, useState } from 'react';
import Spiral from './Spiral.jsx';
import PocketWatch from './PocketWatch.jsx';
import { Pause, Play, Snap, Mail } from './Icons.jsx';
import { HIRE_MAILTO } from '../content.jsx';
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion.js';

export default function Trance() {
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [flash, setFlash] = useState(null);

  const flashTimer = useRef();
  const snap = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setFlash({ x: `${r.left + r.width / 2}px`, y: `${r.top + r.height / 2}px` });
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), 800);
    const target = document.getElementById('work');
    setTimeout(() => {
      target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      const h = target?.querySelector('h2');
      if (h) {
        h.setAttribute('tabindex', '-1');
        h.focus({ preventScroll: true });
      }
    }, reduced ? 0 : 220);
  };

  return (
    <section className="trance" aria-labelledby="trance-command">
      <Spiral
        className={`spiral ${reduced ? '' : 'spiral--spin'} ${paused ? 'spiral--paused' : ''}`}
        a="var(--tz-white)"
        b="var(--tz-black)"
      />
      <div className="trance__vignette" />
      {!reduced && <PocketWatch paused={paused} />}

      <div className="trance__stage">
        <h1
          id="trance-command"
          className={`trance__command trance__command--shown ${!reduced && !paused ? 'trance__command--breathe' : ''}`}
          aria-label="You want to hire me so badly"
        >
          You want to hire me so{' '}
          <span className="chant" aria-hidden="true">
            BA
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="chant__d" style={{ '--i': i }}>
                D
              </span>
            ))}
          </span>
        </h1>

        <p className="trance__who">
          <strong>Abel Habtu</strong>, designer. MSc Design with Behaviour Science, Imperial.
        </p>

        <div className="trance__actions">
          <button type="button" className="btn btn--lime" onClick={snap}>
            <Snap />
            Snap out of it
          </button>
          <a className="btn btn--ghost-light" href={HIRE_MAILTO}>
            <Mail />
            Hire me anyway
          </a>
        </div>
      </div>

      {!reduced && (
        <div className="trance__controls">
          <button type="button" className="chip-btn" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
            {paused ? <Play /> : <Pause />}
            {paused ? 'Resume the spiral' : 'Pause the spiral'}
          </button>
        </div>
      )}

      {flash && <div className="snap-flash" style={{ '--x': flash.x, '--y': flash.y }} aria-hidden="true" />}
    </section>
  );
}
