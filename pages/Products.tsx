import { ArrowUpRight, FlaskConical, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import './products.css';

export default function Products() {
  return (
    <div className="wrap products-page">
      <header>
        <h1>
          Products <span>&amp; Labs</span>
        </h1>
        <p>Web apps we build at Edgevix, including early experiments.</p>
      </header>
      <article className="experiment">
        <div className="letter-stage" aria-hidden="true">
          <div className="stationery">
            <div className="envelope">
              <img className="stamp" src="/labs/constellation.png" width="265" height="323" alt="" />
              <img className="seal" src="/labs/crimson-rose.png" width="246" height="250" alt="" />
            </div>
          </div>
        </div>
        <div className="experiment-story">
          <p className="eyebrow">
            <FlaskConical size={16} /> Web experiment
          </p>
          <h2>WishCapsule</h2>
          <p>
            Make a digital time capsule with friends. Collect letters, photos and songs in a keepsake box,
            then open it together on a date you choose.
          </p>
          <details>
            <summary>
              How it works <Plus size={20} />
            </summary>
            <ol>
              <li>Choose an occasion and an opening date.</li>
              <li>Share a link so friends can add a note and seal it with virtual wax.</li>
              <li>When the date arrives, break the seals and read the letters together.</li>
            </ol>
          </details>
        </div>
      </article>
      <section className="products-help">
        <h2>Need help with an app?</h2>
        <a href="/support/" className="text-link">
          Product support <ArrowUpRight />
        </a>
        <Link to="/contact" className="text-link">
          Contact the studio <ArrowUpRight />
        </Link>
      </section>
    </div>
  );
}
