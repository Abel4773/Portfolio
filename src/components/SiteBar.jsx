import { Link } from '../lib/router.jsx';
import { SpiralMark } from './Spiral.jsx';

export default function SiteBar() {
  return (
    <header className="sitebar">
      <Link to="/" className="sitebar__name" aria-label="Abel Habtu, home">
        <SpiralMark a="var(--trance)" b="var(--lilac-2)" turns={3} />
        Abel Habtu
      </Link>
      <nav aria-label="Main">
        <div className="sitebar__links">
          <Link to="/#work">Work</Link>
          <Link to="/#about" className="hide-sm">
            About
          </Link>
          <Link to="/#contact">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
