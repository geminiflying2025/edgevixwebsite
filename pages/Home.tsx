import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Cpu, Workflow, BarChart3, Globe, ShieldCheck, Zap, Activity, CheckCircle2 } from 'lucide-react';
import { Button, Card, SectionHeader, FadeIn } from '../components/UI';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative pt-20 pb-12">
        <div className="max-w-6xl mx-auto text-center z-10 flex flex-col items-center">
          
          <FadeIn delay={100}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-gray-900 mb-8 leading-[1.05]">
              We build systems that <br className="hidden md:block" />
              <span className="text-gray-300">actually</span> work for you.
            </h1>
          </FadeIn>
          
          <FadeIn delay={200}>
            <p className="text-xl md:text-2xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              From system thinking to execution. We design and build software that fits reality.
            </p>
          </FadeIn>
          
          <FadeIn delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/contact">
                <Button variant="primary" withArrow className="!px-8 !py-4 text-base shadow-btn-primary">Start a Project</Button>
              </Link>
              <Link to="/services">
                <Button variant="secondary" className="!px-8 !py-4 text-base">Learn More</Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 px-6 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 tracking-tight mb-16 text-center">
              What we do
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <FadeIn delay={100}>
              <Card className="h-full">
                <h3 className="text-2xl font-medium text-gray-900 mb-4">For individuals and families</h3>
                <p className="text-gray-500 leading-relaxed">
                  We build systems that support long-term decisions, personal clarity, and family continuity. Tools for managing what matters across time—finances, plans, records, and transitions. Software designed to last and remain useful as circumstances change.
                </p>
              </Card>
            </FadeIn>

            <FadeIn delay={200}>
              <Card className="h-full">
                <h3 className="text-2xl font-medium text-gray-900 mb-4">At organizational scale</h3>
                <p className="text-gray-500 leading-relaxed">
                  When these systems need to operate at larger scale or higher complexity, we extend the same approach to organizations. The work remains focused on clarity, stability, and long-term operation.
                </p>
              </Card>
            </FadeIn>
          </div>

          <FadeIn delay={300}>
            <div className="text-center mt-12">
              <Link to="/solutions" className="text-gray-900 font-medium inline-flex items-center gap-2 hover:gap-3 transition-all text-lg">
                Learn more
                <ArrowRight size={18} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Why Edgevix */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 tracking-tight mb-16 text-center">
              Why Edgevix
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Clarity",
                desc: "We reduce complexity to essential structure. Systems should be understood, not deciphered."
              },
              {
                title: "Stability",
                desc: "Reliability is not a feature. It is the foundation of everything we build."
              },
              {
                title: "Long-term value",
                desc: "We build systems that remain relevant and maintainable over time."
              }
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 100}>
                <Card className="h-full">
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Complexity to Clarity */}
      <section className="py-24 px-6 bg-white/50">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-medium tracking-tight text-gray-900 mb-6">
              Complexity to clarity
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
              Most systems accumulate complexity over time. We help organizations understand what they have, identify what matters, and build what they need. The result is not perfection—it is working software that lasts.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-gray-900 text-white rounded-t-[3rem] mt-12 relative overflow-hidden">
        {/* Abstract shapes in CTA background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-800/30 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-medium mb-6">Let's talk</h2>
            <p className="text-gray-400 text-base mb-8 max-w-2xl mx-auto">
              Whether you're considering a project or exploring our products, we're here to answer questions.
            </p>
            <Link to="/contact">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 shadow-[0_10px_20px_rgba(255,255,255,0.1)]">
                Get in Touch
              </button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}