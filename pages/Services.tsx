import React from 'react';
import { Database, Server, Cog, Layout, Lock, Zap } from 'lucide-react';
import { Card, SectionHeader, FadeIn, Button } from '../components/UI';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Server,
    title: "System Architecture",
    description: "We design and build resilient backend infrastructures capable of handling high-throughput demands without buckling. Scalability is baked in from day one."
  },
  {
    icon: Cog,
    title: "Workflow Automation",
    description: "Eliminate manual bottlenecks. We identify repetitive processes and engineer custom automated solutions that save thousands of hours annually."
  },
  {
    icon: Database,
    title: "Data Integrity & Pipelines",
    description: "Clean, reliable data is the lifeblood of decision making. We build ETL pipelines and storage solutions that ensure your data is accurate and accessible."
  },
  {
    icon: Layout,
    title: "Internal Tools & Dashboards",
    description: "Empower your team with custom interfaces. We build administrative panels and monitoring dashboards tailored specifically to your KPIs."
  },
  {
    icon: Lock,
    title: "Security & Compliance",
    description: "Architecture built with security as a foundational layer, not an afterthought. We ensure your systems meet modern compliance standards."
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Refactoring and optimizing legacy codebases to improve load times, reduce server costs, and enhance overall user experience."
  }
];

export default function Services() {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      <div className="py-16 md:py-24">
        <FadeIn>
          <SectionHeader
            title="Our Expertise"
            subtitle="We don't just write code. We engineer business outcomes through robust technical systems."
          />
        </FadeIn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {services.map((service, index) => (
          <FadeIn key={index} delay={index * 50}>
            <Card className="h-full flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-gray-900 border border-gray-100">
                  <service.icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                  {service.description}
                </p>
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={300}>
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-soft flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-medium text-gray-900 mb-2">Need something specific?</h3>
            <p className="text-gray-500">We specialize in solving unique problems that off-the-shelf software can't handle.</p>
          </div>
          <Link to="/contact">
            <Button variant="primary">Discuss Your Needs</Button>
          </Link>
        </div>
      </FadeIn>
    </div>
  );
}
