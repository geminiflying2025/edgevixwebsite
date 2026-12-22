import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, HeartPulse, House, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import './interior.css';

const domains = [
  {
    icon: House,
    title: 'Household finances',
    detail: 'Bring income and expenses into one view. Families can spot changes in cash flow, compare spending over time, and plan for larger purchases.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Investment and fund analysis',
    detail: 'Compare historical fund performance and track changes in a portfolio. These tools organize information and do not provide investment advice.',
  },
  {
    icon: HeartPulse,
    title: 'Health records',
    detail: 'Keep a timeline of visits and records so families can share relevant details when they change providers. These tools do not provide medical advice.',
  },
  {
    icon: Users,
    title: 'Family care and assisted living',
    detail: 'Coordinate appointments, visits, and everyday tasks across a family. When care arrangements change, everyone can see who is helping and what comes next.',
  },
];

export default function Solutions() {
  return (
    <div className="wrap inner-page">
      <header className="inner-intro">
        <div>
          <p className="eyebrow">Solutions</p>
          <h1>Tools for <span>families.</span></h1>
        </div>
        <p className="inner-lead">
          We explore how software can help people organize records and make decisions
          together as their finances, health, and care needs change.
        </p>
      </header>
      <div className="inner-columns inner-domains">
        {domains.map(({ icon: Icon, title, detail }) => (
          <section key={title}>
            <Icon size={30} strokeWidth={1.65} aria-hidden="true" />
            <h2>{title}</h2>
            <p>{detail}</p>
          </section>
        ))}
      </div>
      <section className="inner-origin">
        <div>
          <p className="eyebrow">For organizations</p>
          <h2>Working with a team?</h2>
        </div>
        <div>
          <p>
            We also work directly with organizations to design, develop, and maintain
            systems around their own workflows.
          </p>
          <div className="inner-actions">
            <Link className="button button-primary" to="/contact">
              Discuss a project <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link className="inner-link" to="/services">
              Our services <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
