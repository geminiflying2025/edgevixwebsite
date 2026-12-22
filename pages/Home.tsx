import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FlaskConical, Gamepad2, MapPin, PanelsTopLeft } from 'lucide-react';
import { GlassMark } from '../components/GlassMark';
import './home.css';

export default function Home() {
  return (
    <div className="wrap home">
      <div className="feature">
        <section className="intro" aria-labelledby="intro-title">
          <div className="intro-copy">
            <p className="eyebrow">
              <MapPin size={17} /> Hong Kong
            </p>
            <h1 id="intro-title">
              Apps for daily life.
              <br />
              <span>Software for work.</span>
            </h1>
            <p className="intro-summary">We design our own web apps and build custom tools for teams.</p>
            <div className="intro-actions">
              <Link className="button button-primary" to="/products">
                What we build <ArrowRight />
              </Link>
              <Link className="button button-outline" to="/contact">
                Discuss a project <ArrowUpRight />
              </Link>
            </div>
          </div>
          <GlassMark />
        </section>
        <section className="catalog" aria-labelledby="catalog-title">
          <div className="catalog-copy">
            <p className="eyebrow">Products &amp; Labs</p>
            <h2 id="catalog-title">Ideas in the browser.</h2>
            <p className="home-detail">
              Explore our web apps and experiments, from everyday tools to playful ways to connect.
            </p>
            <Link className="text-link" to="/products">
              Explore the collection <ArrowRight />
            </Link>
          </div>
          <div aria-hidden="true" className="orbit">
            <span className="tile web-tile">
              <PanelsTopLeft />
            </span>
            <span className="tile game-tile">
              <Gamepad2 />
            </span>
            <span className="tile lab-tile">
              <FlaskConical />
            </span>
          </div>
        </section>
      </div>
      <section className="home-service" aria-labelledby="custom-title">
        <div>
          <p className="eyebrow">Custom software</p>
          <h2 id="custom-title">Tools that fit your workflow.</h2>
        </div>
        <div>
          <p className="home-detail">
            We turn manual steps into web apps and connect the tools your team already uses.
          </p>
          <Link className="text-link" to="/services">
            Our services <ArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
