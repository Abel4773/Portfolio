import { Link } from '../../lib/router.jsx';
import { ArrowLeft } from '../../components/Icons.jsx';
import WakeUp from '../../components/WakeUp.jsx';
import { Win, PixelIcon, SignInFlow, HyperMap, BlueBlock, SignalPath, BinRuler } from './sv-viz.jsx';
import '@fontsource/vt323/400.css';
import '../../themes/spotify-viz.css';

const DESKTOP = [
  ['why', 'doc', 'why_no_login.txt'],
  ['story', 'globe', 'how_it_got_here'],
  ['tech', 'monitor', 'under_the_hood'],
  ['rules', 'cassette', 'rules.jpeg'],
  ['use', 'mic', 'use_it_anyway'],
  ['learned', 'trash', 'what_i_kept'],
];

const STACK = [
  ['Interface', 'React 18, React Router 6, Vite 4'],
  ['Visual engine', 'Butterchurn 2.4.7 (WebGL), 100 presets from butterchurn-presets'],
  ['Audio', 'Web Audio API: MediaStreamSource → AnalyserNode (FFT 2048)'],
  ['Analysis', 'Band averages, RMS volume, adaptive beat detection, tempo from beat gaps'],
  ['Playback', 'Spotify Web Playback SDK (Connect device), Web API /me/player'],
  ['Auth', 'OAuth 2.0 authorisation code + PKCE (S256), no backend'],
  ['Version 1', 'Three.js shader engine, retired for performance'],
  ['Hosting', 'Static build served at /visualizer/ on this site (Vercel)'],
];

const SOURCES = [
  ['Spotify: Update on Developer Access and Platform Security (Feb 2026)', 'https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security'],
  ['Spotify: Web API quota updates for Development Mode (Jul 2026)', 'https://developer.spotify.com/blog/2026-07-23-web-api-quota-updates'],
  ['Spotify: Quota modes', 'https://developer.spotify.com/documentation/web-api/concepts/quota-modes'],
  ['TechCrunch: Spotify changes developer mode API to require Premium, limits test users', 'https://techcrunch.com/2026/02/06/spotify-changes-developer-mode-api-to-require-premium-accounts-limits-test-users/'],
];

export default function SpotifyViz() {
  return (
    <div className="proj sv">
      <section className="sv-hero" aria-labelledby="proj-title">
        <div className="wrap">
          <Link to="/#work" className="back">
            <ArrowLeft />
            All work
          </Link>
          <div className="sv-hero__grid">
            <div className="sv-hero__text">
              <h1 id="proj-title">Spotify Particle Visualizer</h1>
              <p className="sv-hero__lede">
                It works. Spotify just won’t let <b>you</b> sign in. Here is why, how it’s built, and how to use it
                anyway.
              </p>
              <dl className="sv-meta">
                <div>
                  <dt>Role</dt>
                  <dd>Solo: design and code</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>August 2025 to now</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>React, Web Audio, Butterchurn (WebGL), Spotify Web Playback SDK</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>Live, microphone mode open to everyone</dd>
                </div>
              </dl>
            </div>
            <div className="sv-desk">
              <nav className="sv-desk__icons" aria-label="Sections">
                {DESKTOP.map(([id, icon, label]) => (
                  <a key={id} href={`#${id}`} className="sv-desk__icon">
                    <PixelIcon name={icon} />
                    <span>{label}</span>
                  </a>
                ))}
              </nav>
              <Win title="Sign in with Spotify" className="sv-desk__dialog" tone="blue">
                <p className="sv-dialog__q">?????</p>
                <p className="sv-dialog__sub">Your account isn’t on the list.</p>
                <div className="sv-dialog__btns">
                  <a href="#why" className="w98btn w98btn--focus">
                    OK
                  </a>
                  <a href="#use" className="w98btn">
                    Use the mic
                  </a>
                </div>
              </Win>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap sv-body">
        <section className="sv-sec" id="why" aria-labelledby="why-h">
          <h2 id="why-h">Why can’t I sign in?</h2>
          <p className="sv-lead">
            Spotify’s rules decide who can log in to an app like this one, not the app. Answer two questions and follow
            the arrows.
          </p>
          <SignInFlow />
        </section>

        <section className="sv-sec" id="story" aria-labelledby="story-h">
          <h2 id="story-h">How it got here</h2>
          <p className="sv-lead">
            Three versions, each pushed by a limit: first the GPU, then Spotify. Point at a window to read it.
          </p>
          <HyperMap />
        </section>

        <section className="sv-sec" id="tech" aria-labelledby="tech-h">
          <h2 id="tech-h">Under the hood</h2>
          <p className="sv-lead">
            No server. Everything from the microphone to the pixels happens in your browser, about sixty times a
            second. Point at a box to see what it does.
          </p>
          <SignalPath />
          <div className="sv-split">
            <Win title="System Properties: visualizer" menu={['General', 'Stack', 'Audio']} tone="grey" className="sv-stack">
              <dl>
                {STACK.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Win>
            <div className="sv-notes">
              <h3>Decisions worth explaining</h3>
              <ul>
                <li>
                  <b>Butterchurn over my own shaders.</b> Version 1’s Three.js engine looked right but needed more GPU
                  than most laptops have. Butterchurn’s mesh warp runs on integrated graphics; I kept the UI and the audio
                  pipeline my own.
                </li>
                <li>
                  <b>Raw microphone, not “clean” audio.</b> Browsers tune microphones for calls. Echo cancellation,
                  noise suppression and auto-gain are off, or the beats get flattened.
                </li>
                <li>
                  <b>PKCE instead of a backend.</b> The app is static. PKCE lets a browser-only app sign in to Spotify
                  without hiding a client secret on a server.
                </li>
                <li>
                  <b>One audio graph.</b> The analyser and Butterchurn share one AudioContext, so the meters and the
                  visuals react to the same samples.
                </li>
              </ul>
            </div>
          </div>
          <h3 className="sv-h3">Where bass, mid and treble come from</h3>
          <BinRuler />
        </section>

        <section className="sv-sec sv-rules" id="rules" aria-labelledby="rules-h">
          <h2 id="rules-h">The rules</h2>
          <div className="sv-rules__grid">
            <BlueBlock />
            <div>
              <p className="sv-lead">What stands between a visitor and the Spotify button, as of December 2026:</p>
              <ol className="sv-list">
                <li>
                  <b>November 2024.</b> Spotify closed the Audio Features and Audio Analysis endpoints to new apps.
                  The per-track tempo and loudness data a visualiser wants isn’t available.
                </li>
                <li>
                  <b>February 2026.</b> Development Mode apps need the developer to have Premium, and each app can
                  have up to <b>five</b> authorised users. Existing apps moved to these rules on 9 March.
                </li>
                <li>
                  <b>Extended quota</b> removes the user limit, but you apply as an organisation, and Spotify reviews
                  for commercial viability. A student side project doesn’t qualify.
                </li>
                <li>
                  <b>Playback</b> through the Web Playback SDK also needs the listener to have Premium, in a browser
                  with DRM support.
                </li>
              </ol>
              <details className="sv-sources">
                <summary>Sources</summary>
                <ul>
                  {SOURCES.map(([t, u]) => (
                    <li key={u}>
                      <a href={u} target="_blank" rel="noreferrer">
                        {t}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </section>

        <section className="sv-sec" id="use" aria-labelledby="use-h">
          <h2 id="use-h">Use it anyway</h2>
          <div className="sv-use">
            <Win title="README.txt" menu={['File', 'Edit', 'Search', 'Help']} tone="teal" className="sv-readme">
              <ol>
                <li>Open the visualiser and press “Try it with your microphone”.</li>
                <li>Allow the microphone when the browser asks.</li>
                <li>Play music out loud, near the laptop. Louder is better.</li>
                <li>Or route your computer’s audio into the input (Stereo Mix on Windows, a loopback app on a Mac).</li>
                <li>Press “Hide Controls” for full screen. Presets change as you go.</li>
              </ol>
              <p className="sv-readme__sig">Works best in Chrome or Edge on a laptop or desktop.</p>
            </Win>
            <div className="sv-menu" aria-hidden="true">
              {['What', 'Would', 'You', 'Play ▸', 'If', 'Anyone', 'Could', 'Hear?'].map((w, i) => (
                <span key={w} className={i === 3 ? 'is-hot' : ''}>
                  {w}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="sv-sec" id="learned" aria-labelledby="learned-h">
          <h2 id="learned-h">What I kept</h2>
          <ul className="sv-list sv-list--plain">
            <li>
              Elegance isn’t maximalism; it’s stability. The prettier engine lost to the one that runs on everyone’s
              laptop.
            </li>
            <li>
              Treat real-time data as a material, not a constraint. When Spotify’s data went away, the room became the
              input.
            </li>
            <li>
              A platform’s rules are part of the design. If I rebuilt it, I’d design for the microphone from day one and
              keep Spotify as an optional extra.
            </li>
          </ul>
        </section>

        <section className="sv-sec sv-doorsec" aria-label="Open the visualiser">
            <Win title="Open the visualiser?" className="sv-door" tone="blue">
              <div className="sv-door__row">
                <PixelIcon name="monitor" size={64} />
                <p>
                  The visualiser opens full screen. It asks for your microphone; nothing is recorded or sent anywhere.
                </p>
              </div>
              <div className="sv-dialog__btns">
                <a href="/visualizer/" className="w98btn w98btn--focus w98btn--big">
                  Open the visualiser
                </a>
                <a href="https://github.com/Abel4773/Spotify-visualizer" target="_blank" rel="noreferrer" className="w98btn w98btn--big">
                  Source on GitHub
                </a>
              </div>
            </Win>
        </section>
      </div>

      <WakeUp />
    </div>
  );
}
