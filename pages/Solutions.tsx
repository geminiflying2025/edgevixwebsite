import React from 'react';
import { TrendingUp, Truck, Users, Activity } from 'lucide-react';
import { Card, SectionHeader, FadeIn } from '../components/UI';

const solutions = [
  {
    category: "Fintech",
    title: "High-Frequency Transaction Processing",
    icon: TrendingUp,
    problem: "A growing fintech firm experienced latency issues during market peaks, leading to failed transactions and user churn.",
    approach: "We re-architected their event loop and database sharding strategy, implementing a message queue system to decouple processing.",
    outcome: "99.99% uptime during peak loads and a 400% increase in transaction throughput capacity."
  },
  {
    category: "Logistics",
    title: "Real-Time Fleet Intelligence",
    icon: Truck,
    problem: "A logistics provider had a 2-hour delay in their data reporting, making real-time route optimization impossible.",
    approach: "Built a custom edge-computing layer that synchronizes local vehicle data with a central cloud dashboard instantly.",
    outcome: "Live tracking with <500ms latency, resulting in a 15% reduction in fuel costs across the fleet."
  },
  {
    category: "Healthcare",
    title: "Secure Patient Data Unification",
    icon: Activity,
    problem: "Fragmented records across 4 different legacy systems caused administrative errors and compliance risks.",
    approach: "Developed a secure middleware API layer to normalize data formats and provide a single source of truth without replacing legacy systems entirely.",
    outcome: "Unified view for clinicians and zero compliance breaches in the following audit cycle."
  },
  {
    category: "Enterprise",
    title: "Automated Resource Allocation",
    icon: Users,
    problem: "Manual scheduling of 500+ specialized contractors was leading to double-bookings and massive overhead.",
    approach: "Created a constraints-based scheduling engine that automatically matches project requirements with available talent.",
    outcome: "Scheduling time reduced from 3 days to 4 hours per week."
  }
];

export default function Solutions() {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
       <div className="py-16 md:py-24">
        <FadeIn>
          <SectionHeader
            title="Real-World Solutions"
            subtitle="Concrete examples of how we apply systems thinking to complex operational challenges."
          />
        </FadeIn>
      </div>

      <div className="space-y-12">
        {solutions.map((item, index) => (
          <FadeIn key={index} delay={index * 100}>
            <Card className="p-0 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="lg:col-span-4 bg-gray-50/50 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-gray-400 text-sm font-medium uppercase tracking-wider mb-4">
                    <item.icon size={16} />
                    {item.category}
                  </div>
                  <h3 className="text-2xl font-medium text-gray-900 leading-tight">
                    {item.title}
                  </h3>
                </div>
                <div className="lg:col-span-8 p-8 md:p-10">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">The Problem</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Our Approach</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.approach}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">The Outcome</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.outcome}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
