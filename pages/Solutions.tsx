import React from 'react';
import { TrendingUp, Heart, Users, Home } from 'lucide-react';
import { Card, SectionHeader, FadeIn } from '../components/UI';
import { Link } from 'react-router-dom';

const solutionDomains = [
  {
    icon: TrendingUp,
    title: "Investment and fund analysis",
    description: "Systems that help individuals and families understand investment decisions over time. Track performance, compare options, and maintain clarity as portfolios evolve. Built to support informed decision-making, not to provide advice."
  },
  {
    icon: Home,
    title: "Family financial intelligence",
    description: "Tools for managing household finances, understanding cash flow patterns, and planning across years. Designed to bring transparency to what is happening financially and help families make choices aligned with their priorities."
  },
  {
    icon: Heart,
    title: "Health management systems",
    description: "Systems that organize medical records, track health patterns, and support continuity across providers. Designed to help individuals and families maintain clarity about their health over time. Not medical advice—systems for informed participation."
  },
  {
    icon: Users,
    title: "Assisted living and family support",
    description: "Systems that support families managing care transitions, coordinating support, and maintaining connection across distance or complexity. Built to reduce friction in difficult life stages and preserve what matters."
  }
];

export default function Solutions() {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      {/* Hero Section */}
      <div className="py-16 md:py-24">
        <FadeIn>
          <SectionHeader
            title="Services / Solutions"
            subtitle="We design, build, and operate systems that help individuals and families manage complexity across time. These systems support decision-making in areas that matter: finances, health, care, and continuity."
          />
        </FadeIn>
      </div>

      {/* Four Solution Domains */}
      <div className="mb-32">
        <FadeIn>
          <h2 className="text-2xl font-medium text-gray-900 mb-12">What we build</h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutionDomains.map((domain, index) => (
            <FadeIn key={index} delay={index * 100}>
              <Card className="h-full">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-gray-900 shadow-sm border border-gray-100">
                  <domain.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-4">{domain.title}</h3>
                <p className="text-gray-500 leading-relaxed">{domain.description}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* How Systems Evolve */}
      <div className="mb-32">
        <FadeIn>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-medium text-gray-900 mb-6 text-center">How these systems evolve</h2>
            <p className="text-lg text-gray-500 leading-relaxed text-center mb-12">
              Some systems begin through close collaboration—designed with specific needs in mind. Over time, certain systems are refined and operated directly by Edgevix as long-term solutions. This is not a split between services and products. It is a natural progression of the same work.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FadeIn delay={100}>
                <div className="text-center p-8 bg-gray-50/50 rounded-2xl">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Built in collaboration</h3>
                  <p className="text-gray-500 leading-relaxed">
                    Systems designed alongside individuals, families, or organizations. Custom-built to fit specific contexts and constraints.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={200}>
                <div className="text-center p-8 bg-gray-50/50 rounded-2xl">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Operated long-term</h3>
                  <p className="text-gray-500 leading-relaxed">
                    Systems we choose to run and maintain directly. Refined through sustained use and operated as platforms or products.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Organizational Scale */}
      <div className="mb-32">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-medium text-gray-900 mb-6">At organizational scale</h2>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              When these systems need to operate at larger scale or higher complexity, we extend the same approach to organizations. The work remains focused on clarity, stability, and long-term operation. This includes system design, custom development, and sustained maintenance.
            </p>
            <Link 
              to="/contact" 
              className="text-gray-900 font-medium inline-flex items-center gap-2 hover:gap-3 transition-all"
            >
              Discuss a project
              <span>→</span>
            </Link>
          </div>
        </FadeIn>
      </div>

      {/* Final Note */}
      <FadeIn>
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-soft text-center max-w-3xl mx-auto">
          <p className="text-gray-500 leading-relaxed">
            These systems are not quick fixes or temporary tools. They are designed to remain useful and maintainable over years. If you're interested in understanding more about how we work or what we're building, we're available to talk.
          </p>
        </div>
      </FadeIn>
    </div>
  );
}
