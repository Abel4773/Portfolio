import { useEffect } from 'react';
import { useRouter, Link } from './lib/router.jsx';
import SiteBar from './components/SiteBar.jsx';
import Home from './pages/Home.jsx';
import ToolTrailer from './pages/work/ToolTrailer.jsx';
import NhsApp from './pages/work/NhsApp.jsx';
import CrashData from './pages/work/CrashData.jsx';
import HappySongs from './pages/work/HappySongs.jsx';
import SpotifyViz from './pages/work/SpotifyViz.jsx';
import WhoKnowsYou from './pages/work/WhoKnowsYou.jsx';
import WakeUp from './components/WakeUp.jsx';
import { PROJECTS } from './content.jsx';

const PAGES = {
  'tool-trailer': ToolTrailer,
  'nhs-app': NhsApp,
  'crash-data': CrashData,
  'happy-songs': HappySongs,
  'spotify-visualizer': SpotifyViz,
  'who-knows-you': WhoKnowsYou,
};
const EXTRA_TITLES = { 'spotify-visualizer': 'Spotify Particle Visualizer', 'who-knows-you': 'Who Knows You?' };

const BASE_TITLE = 'Abel Habtu: designer, behaviour science, how things break';

function NotFound() {
  return (
    <>
      <section className="proj-hero" aria-labelledby="proj-title">
        <div className="wrap">
          <h1 id="proj-title">This page is a hallucination.</h1>
          <p className="proj-hero__lede">
            Nothing lives here. <Link to="/">Go back to the spiral</Link>, or straight to the{' '}
            <Link to="/#work">work</Link>.
          </p>
        </div>
      </section>
      <WakeUp />
    </>
  );
}

export default function App() {
  const { path } = useRouter();
  const m = path.match(/^\/work\/([\w-]+)$/);
  const slug = m?.[1];
  const Page = path === '/' ? Home : slug && PAGES[slug] ? PAGES[slug] : NotFound;

  useEffect(() => {
    const p = PROJECTS.find((x) => x.slug === slug);
    const t = p?.title || EXTRA_TITLES[slug];
    document.title = t ? `${t} | Abel Habtu` : Page === NotFound ? `Not found | Abel Habtu` : BASE_TITLE;
  }, [slug, Page]);

  // Honour #hash links on first load.
  useEffect(() => {
    if (window.location.hash) {
      requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView());
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteBar />
      <main id="main" key={path}>
        <Page />
      </main>
    </>
  );
}
