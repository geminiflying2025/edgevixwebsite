import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './interior.css';

const steps = [
  {
    title: 'Discovery and audit',
    detail: 'We talk to the people doing the work and walk through a real task. Together we identify where time is lost, which systems are involved, and what needs to change.',
  },
  {
    title: 'System design',
    detail: 'We map the proposed workflow, the data it needs, and the connections to your existing tools. You review the design and agree on the scope before we start development.',
  },
  {
    title: 'Two-week sprints',
    detail: 'Every two weeks, we give you working software to try. You test it against familiar tasks and tell us what to adjust in the next release.',
  },
  {
    title: 'Launch and support',
    detail: 'After launch, we monitor performance and listen to users. As your team and workload grow, we refine the software and update the documentation.',
  },
];

export default function HowWeWork() {
  return (
    <div className="wrap inner-page">
      <header className="inner-intro">
        <div>
          <p className="eyebrow">Process</p>
          <h1>How we <span>work.</span></h1>
        </div>
        <p className="inner-lead">
          You help shape the first design, test each release, and set priorities as the project develops.
        </p>
      </header>
      <ol className="inner-steps">
        {steps.map(({ title, detail }, index) => (
          <li key={title}>
            <span className="inner-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h2>{title}</h2>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
      <div className="inner-actions">
        <Link className="button button-primary" to="/contact">
          Discuss a project <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <Link className="inner-link" to="/services">
          Our services <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
