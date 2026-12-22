import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './interior.css';

export default function About() {
  return (
    <div className="wrap inner-page">
      <header className="inner-intro">
        <div>
          <p className="eyebrow"><MapPin size={15} aria-hidden="true" /> Hong Kong</p>
          <h1>About <span>Edgevix.</span></h1>
        </div>
        <p className="inner-lead">
          Edgevix Technology Limited is a software company based in Kwun Tong, Hong Kong.
          We build our own web apps and develop custom software for teams.
        </p>
      </header>
      <section className="inner-origin">
        <div>
          <p className="eyebrow">Our name</p>
          <h2>Built on the edge<br />of possibility.</h2>
        </div>
        <div>
          <p>
            Edgevix brings together <em>edge</em>, the limit of what technology can do,
            and <em>vis</em>, the Latin word for strength.
          </p>
          <p>
            For our engineers, the test of an idea is how well it works in daily use.
            A successful automation might save someone from copying the same information
            into three different systems every morning.
          </p>
        </div>
      </section>
      <div className="inner-columns">
        <section>
          <h2>Quiet confidence</h2>
          <p>
            We write clear code and document the decisions behind it so the people
            maintaining a system can understand how it works.
          </p>
        </section>
        <section>
          <h2>Long-term thinking</h2>
          <p>
            People change jobs, workflows evolve, and the tools around a system change.
            We design software that teams can keep adapting over the years.
          </p>
        </section>
      </div>
      <div className="inner-actions">
        <Link className="button button-primary" to="/how-we-work">
          How we work <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link className="inner-link" to="/contact">
          Contact us <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
