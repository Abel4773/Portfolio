import Spiral from './Spiral.jsx';
import { ArrowRight, External, FileText } from './Icons.jsx';
import { CONTACT } from '../content.jsx';

// The closing contact section, shared by every page.
export default function WakeUp() {
  return (
    <section className="wake" id="contact" aria-labelledby="contact-title">
      <Spiral className="wake__spiral" a="var(--indigo)" b="var(--ink)" turns={7} />
      <div className="wrap">
        <h2 id="contact-title">
          Wide awake? <span>Hire me</span> anyway.
        </h2>
        <p className="wake__lede">No spinning this time. If the work made the case, I would like to hear from you.</p>
        <a className="wake__email" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
        <div className="wake__actions">
          <a className="btn btn--lime" href={CONTACT.cv}>
            <FileText />
            CV (PDF)
          </a>
          <a className="btn btn--ghost-light" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
            <External />
          </a>
          <a className="btn btn--ghost-light" href={CONTACT.github} target="_blank" rel="noreferrer">
            GitHub
            <External />
          </a>
        </div>

        <div className="wake__avail">
          <p>
            <strong>Looking for</strong>
            Product, UX and behavioural design; creative technology. Also open to digital forensics roles.
          </p>
          <p>
            <strong>When</strong>
            Part-time during term. Summer 2027 internships. Graduate roles from late 2027.
          </p>
          <p>
            <strong>Where</strong>
            London, or remote. I usually reply within a day.
          </p>
        </div>

        <footer className="footer">
          <span>© 2026 Abel Habtu. Built with React and a spiral.</span>
          <a href="/terminal/">
            The old terminal site still runs <ArrowRight style={{ display: 'inline', width: '1em', verticalAlign: '-0.15em' }} />
          </a>
        </footer>
      </div>
    </section>
  );
}
