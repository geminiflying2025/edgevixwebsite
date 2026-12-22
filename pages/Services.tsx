import { ArrowRight, ArrowUpRight, Database, PanelsTopLeft, Workflow } from 'lucide-react';
import { Link } from 'react-router-dom';
import './interior.css';

const services = [
  {
    title: 'System design',
    detail: 'We map how information moves through your team and decide which tools to keep, which to connect, and where a new web app would help.',
  },
  {
    title: 'Web development',
    detail: 'We build custom forms, dashboards, and internal tools. Integrations with existing software let people enter information once and use it across the team.',
  },
  {
    title: 'Ongoing maintenance',
    detail: 'We monitor the software, fix issues, and adapt it as your operations change. We also run and maintain our own products for long-term use.',
  },
];

export default function Services() {
  return (
    <div className="wrap inner-page">
      <header className="inner-services">
        <div>
          <p className="eyebrow">Services</p>
          <h1>Custom <span>software.</span></h1>
          <p className="inner-lead">
            We turn manual tasks into web apps that fit the way your team works.
          </p>
          <Link className="button button-primary" to="/contact">
            Discuss a project <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="inner-flow" aria-hidden="true">
          <svg viewBox="0 0 440 220" fill="none">
            <path d="M0 175H95Q119 175 119 151V134Q119 110 143 110H297Q321 110 321 86V69Q321 45 345 45H440" />
            <path d="M0 45H95Q119 45 119 69V86Q119 110 143 110H297Q321 110 321 134V151Q321 175 345 175H440" />
            <path d="M0 110H440" />
            <circle cx="119" cy="110" r="4" /><circle cx="321" cy="110" r="4" />
          </svg>
          <span><PanelsTopLeft /></span>
          <span><Workflow /></span>
          <span><Database /></span>
        </div>
      </header>
      <div className="inner-offerings">
        {services.map(({ title, detail }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{detail}</p>
          </section>
        ))}
      </div>
      <div className="inner-actions">
        <Link className="button button-outline" to="/how-we-work">
          How we work <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link className="inner-link" to="/solutions">
          Explore solutions <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
