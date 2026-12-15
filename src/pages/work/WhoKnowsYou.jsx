import { useState } from 'react';
import { ProjectLayout, Chapter, Suggestion } from '../../components/ProjectLayout.jsx';
import '@fontsource/vt323/400.css';
import '../../themes/who-knows-you.css';

// Real cards the app produced from its invented sample exports (code/samples in the project repo).
const CARDS = [
  { app: 'Hinge', title: 'Your match rate', say: 'You sent 1,460 likes and 96 turned into matches: 7%.' },
  { app: 'Spotify + Hinge', title: 'Late nights & Hinge', say: 'On your latest nights you send 4.5× more Hinge likes than on early nights.' },
  { app: 'Spotify', title: 'After dark', say: '52% of everything you play is between 11 PM and 4 AM.' },
  { app: 'Instagram', title: 'Advertisers with your data', say: '412 advertisers have your info.' },
  { app: 'LinkedIn', title: 'Your job hunt', say: 'You applied for 51 jobs, 5 of them after midnight.' },
  { app: 'Apple + phone', title: 'What late nights cost', say: '2 hours less sleep on nights you’re on your phone after midnight.' },
];

function CardPicker() {
  const [hidden, setHidden] = useState(() => new Set([0, 4]));
  const toggle = (i) =>
    setHidden((h) => {
      const n = new Set(h);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });
  const shown = CARDS.length - hidden.size;
  return (
    <Suggestion title="Choose what you post" intro="Some insights are too personal to share. Press a card to hide it from your avatar.">
      <ul className="wky-cards">
        {CARDS.map((c, i) => (
          <li key={c.title}>
            <button type="button" className="wky-card" aria-pressed={!hidden.has(i)} onClick={() => toggle(i)}>
              <span className="wky-card__app">{c.app}</span>
              <strong>{c.title}</strong>
              <span>{c.say}</span>
              <span className="wky-card__state">{hidden.has(i) ? 'Hidden' : 'Shown'}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="suggest__out" aria-live="polite">
        Your post shows <b>{shown} of {CARDS.length}</b> cards.
        {hidden.size > 0 && <> Kept to yourself: {[...hidden].sort().map((i) => CARDS[i].title).join(', ')}.</>}
      </p>
      <p className="note">Numbers come from invented sample exports, not a real person.</p>
    </Suggestion>
  );
}

function Fig({ src, alt, w, h, children }) {
  return (
    <figure className="wky-fig">
      <div className="photo" style={{ aspectRatio: `${w} / ${h}` }}>
        <img src={src} alt={alt} loading="lazy" width={w} height={h} />
      </div>
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}

export default function WhoKnowsYou() {
  return (
    <ProjectLayout
      slug="who-knows-you"
      title="Who Knows You?"
      lede={
        <>
          A character select screen for your data: drop in your exports from <b>12 apps</b> and see what each company
          knows about you, on a little PS1-style you.
        </>
      }
      meta={[
        ['Role', 'Solo: concept, design, direction and testing, built with an AI coding assistant'],
        ['Year', '2025'],
        ['Type', 'Design engineering, interactive data experience'],
        ['Platform', 'Desktop, fully offline'],
      ]}
      figure={
        <img
          className="wky-hero-img"
          src="/work/wky-data.webp"
          alt="A laptop showing a low-poly avatar in a room, with insight cards from different apps floating around it"
          width="1600"
          height="1021"
        />
      }
    >
      <Chapter title="The question" id="question">
        <p className="callout">
          How much do they actually know about us, and do they know <b>more than we know</b> about ourselves?
        </p>
        <p>
          Each app only shows you its own slice. People don’t recognise how much it is until all of it is together in
          one place, and how complete a picture you could get of a person from it. I wanted to raise questions about
          information security and how much we hand over, and keep it fun enough that people would want to screenshot
          it and post it.
        </p>
      </Chapter>

      <Chapter title="The problem" id="problem">
        <p>
          Under data protection law, every big platform will give you a copy of your data. It arrives as a zip of
          hundreds of JSON and CSV files that nobody reads. <strong>Having access to your data isn’t the same as
          understanding it.</strong>
        </p>
        <p>
          The obvious fix makes it worse: a website that says “upload your exports and we’ll analyse them” asks people
          to hand their most sensitive data to yet another company. So the brief had two sides:
        </p>
        <ol className="plain-list">
          <li>Make the data readable, and fun.</li>
          <li>Never take the data anywhere. Everything stays on the person’s own machine.</li>
        </ol>
      </Chapter>

      <Chapter title="The concept" id="concept" wide>
        <p>
          Your data as a video game character. You build a late-90s 3D version of yourself, then drop your exports in,
          and cards appear around your avatar saying what each company thinks it knows about you. The PS1 look (low-res
          3D, wobbly textures, chunky menus, stat bars) gave a familiar, playful frame for something that’s actually
          quite unsettling.
        </p>
        <Fig src="/work/wky-editor.webp" alt="The avatar editor: a low-poly character with menus for body, face, hair and clothes" w={1600} h={1021}>
          The editor. The stat bars from character select screens became how much each app knows about you.
        </Fig>
      </Chapter>

      <Chapter title="Key decisions" id="decisions" wide>
        <div className="wky-decisions">
          <div>
            <h3>Put the data on the body, not in a table</h3>
            <p>
              The first version laid the cards out in a grid. It read like a dashboard, rigid and easy to skim past. Now
              they float freely around the avatar, each linked to a part of the body: music by the ears, places by the
              feet. It makes the data feel like it’s about you.
            </p>
          </div>
          <div>
            <h3>“Is this you?”</h3>
            <p>
              Every card asks <b>Is this you? Y / N</b>. Reading a list of facts is passive; judging whether a company
              got you right isn’t.
            </p>
          </div>
          <div>
            <h3>Link the apps together</h3>
            <p>
              The most surprising cards cross-reference one platform against another: you swipe more on Hinge while
              listening to certain music, or late-night food orders turn up in what Meta was told. The app doesn’t say
              whether one causes the other. It leaves people to find their own explanations.
            </p>
          </div>
          <div>
            <h3>Let people choose what shows</h3>
            <p>
              Some insights are the most interesting and the most personal. A swipeable card picker lets people decide
              what their avatar shows before they post it.
            </p>
          </div>
        </div>
        <Fig src="/work/wky-beach.webp" alt="The avatar on a beach with cards floating around it, linked to its head, hands and feet" w={1600} h={1021}>
          Cards float around the avatar, each tied to a part of the body.
        </Fig>
        <CardPicker />
        <div className="wky-decisions">
          <div>
            <h3>Your own face</h3>
            <p>
              You can load a selfie and it’s fitted onto the avatar’s head, with hair colour taken from the photo. Face
              detection runs on the computer, and the photo is never stored.
            </p>
          </div>
          <div>
            <h3>A retro boot screen</h3>
            <p>
              Reading large exports takes a moment, so the wait becomes part of the world: start-up text (including
              “Network: OFF”), a splash screen, then a late-90s desktop that ticks off each app as it’s read.
            </p>
          </div>
        </div>
        <div className="photo-row">
          <Fig src="/work/wky-face.webp" alt="The face editor fitting a photo of a face onto the avatar's head" w={1600} h={1021}>
            Fitting a photo onto the avatar.
          </Fig>
          <Fig src="/work/wky-boot.webp" alt="A teal late-90s desktop with a Reading your data window listing apps" w={1600} h={1021}>
            The boot screen while exports are read.
          </Fig>
        </div>
      </Chapter>

      <Chapter title="Designed to be shared" id="sharing">
        <p>
          I wanted people to take ownership of data they’re the subject of, and to want to post it. The screens are
          composed to work as posts.
        </p>
        <div className="photo-row wky-phones">
          <Fig src="/work/wky-post-links.webp" alt="A phone showing an Instagram-style post of an avatar surrounded by cross-app cards" w={700} h={1286} />
          <Fig src="/work/wky-post-beach.webp" alt="A phone showing an Instagram-style post of the beach scene" w={700} h={1286} />
        </div>
        <p className="note">Concept mockups. The accounts, likes and comments are invented.</p>
      </Chapter>

      <Chapter title="How it’s built" id="built">
        <ul className="plain-list">
          <li>
            <b>Security first:</b> a small local server on the person’s own computer. Nothing is uploaded, it works with
            Wi-Fi off, and the page is blocked from contacting the internet.
          </li>
          <li>
            <b>Respect:</b> private messages and DMs are never read. The app only looks at what companies recorded about
            you.
          </li>
          <li>
            <b>No setup:</b> no account and no installer. Double-click to start.
          </li>
          <li>
            <b>The look:</b> a hand-written software 3D renderer reproduces the PS1 quirks on purpose.
          </li>
        </ul>
      </Chapter>

      <Chapter title="Process" id="process">
        <p>
          I relied heavily on references, and worked through continuous testing and iteration: when something went
          wrong, I pointed out how and recommended the fix. A picture often worked better than a description. The card
          layout went from a grid to floating cards, the body was rebuilt against character references, the hair was
          reworked after testing on a real photo, and one background became three.
        </p>
      </Chapter>

      <Chapter title="The trade-off" id="tradeoff">
        <p className="callout">
          Security over reach: <b>no phone or web version</b>, even though that’s where most people are.
        </p>
        <p>
          With this much data, I can’t in good conscience encourage people to take it anywhere other than their own
          machine.
        </p>
      </Chapter>

      <Chapter title="Outcome and next steps" id="outcome">
        <p>
          12 apps supported. The sample exports produce <strong>95 insight cards from about 115,000 records</strong>,
          and no data leaves the computer. Next:
        </p>
        <ol className="plain-list">
          <li>A built-in, step-by-step guide to requesting your data from each app.</li>
          <li>Support for more apps.</li>
          <li>Export your screen straight into the right format for a post.</li>
        </ol>
        <p>
          <a className="btn btn--ink" href="https://github.com/Abel4773/who-knows-you" target="_blank" rel="noreferrer">
            Source and setup on GitHub
          </a>
        </p>
      </Chapter>
    </ProjectLayout>
  );
}
