import React from 'react';
import { Search, PenTool, Hammer, RefreshCw } from 'lucide-react';
import { Card, SectionHeader, FadeIn } from '../components/UI';

const steps = [
  {
    num: "01",
    title: "Discovery & Audit",
    icon: Search,
    desc: "We don't guess. We start by auditing your current infrastructure and workflows. We interview stakeholders to understand not just what you need, but why you need it."
  },
  {
    num: "02",
    title: "Strategic Blueprint",
    icon: PenTool,
    desc: "Before a single line of code is written, we deliver a comprehensive architectural blueprint. This ensures alignment and eliminates scope creep down the road."
  },
  {
    num: "03",
    title: "Agile Execution",
    icon: Hammer,
    desc: "We build in two-week sprints, providing you with testable deliverables at every stage. You see the progress, and we adjust to feedback in real-time."
  },
  {
    num: "04",
    title: "Refine & Scale",
    icon: RefreshCw,
    desc: "Launch is not the finish line. We monitor system performance, gather user feedback, and iterate to ensure the solution scales with your growth."
  }
];

export default function HowWeWork() {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      <div className="py-16 md:py-24">
        <FadeIn>
          <SectionHeader
            title="Our Methodology"
            subtitle="A structured, transparent process designed to reduce risk and maximize impact."
            alignment="center"
          />
        </FadeIn>
      </div>

      <div className="relative">
        {/* Connector Line (Desktop) */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 z-0"></div>

        <div className="space-y-12 lg:space-y-24 relative z-10">
          {steps.map((step, index) => (
            <FadeIn key={index} delay={index * 100}>
              <div className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Content Side */}
                <div className="w-full lg:w-1/2 text-center lg:text-left">
                  <div className={`hidden lg:flex items-center gap-4 mb-4 ${index % 2 === 1 ? 'justify-end' : 'justify-start'}`}>
                    <span className="text-6xl font-light text-gray-100">{step.num}</span>
                  </div>
                  <h3 className="text-2xl font-medium text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-500 leading-relaxed max-w-md mx-auto lg:mx-0">
                    {step.desc}
                  </p>
                </div>

                {/* Visual Icon Side (Center Node) */}
                <div className="w-16 h-16 bg-white rounded-full border border-gray-100 shadow-soft flex items-center justify-center shrink-0 relative">
                   <step.icon size={24} className="text-gray-800" />
                   {/* Mobile Number */}
                   <span className="lg:hidden absolute -top-8 text-4xl font-light text-gray-200">{step.num}</span>
                </div>

                {/* Empty Spacer Side */}
                <div className="w-full lg:w-1/2 hidden lg:block"></div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
