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
          <FadeIn>
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white border border-gray-100 shadow-sm mb-10 transition-transform hover:scale-105 duration-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[11px] font-semibold tracking-widest uppercase text-gray-400">
                Built on the edge of possibility
              </span>
            </div>
          </FadeIn>
          
          <FadeIn delay={100}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-gray-900 mb-8 leading-[1.05]">
              We build systems that <br className="hidden md:block" />
              <span className="text-gray-300">actually</span> work for you.
            </h1>
          </FadeIn>
          
          <FadeIn delay={200}>
            <p className="text-xl md:text-2xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              Move beyond the prototype. We deliver silent, consistent execution layers designed to run your business without friction.
            </p>
          </FadeIn>
          
          <FadeIn delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-24">
              <Link to="/contact">
                <Button variant="primary" withArrow className="!px-8 !py-4 text-base shadow-btn-primary">Start a Project</Button>
              </Link>
              <Link to="/services">
                <Button variant="secondary" className="!px-8 !py-4 text-base">Explore Services</Button>
              </Link>
            </div>
          </FadeIn>

          {/* Visual Anchor - Minimal System Status Panel */}
          <FadeIn delay={400} className="w-full max-w-3xl mx-auto">
             <div className="relative group cursor-default">
                <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-gray-200/60 shadow-card-depth p-2 flex items-center justify-between gap-4 md:gap-8 overflow-hidden transition-all duration-700 hover:shadow-card-depth-hover hover:-translate-y-1">
                   
                   {/* Status Node 1 */}
                   <div className="flex items-center gap-4 px-6 py-4 rounded-xl flex-1 min-w-[140px]">
                      <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 shadow-sm">
                         <Activity size={18} strokeWidth={1.5} />
                      </div>
                      <div className="text-left">
                         <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Status</div>
                         <div className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                            Operational
                         </div>
                      </div>
                   </div>

                   {/* Divider */}
                   <div className="w-px h-12 bg-gray-100 hidden sm:block"></div>

                   {/* Status Node 2 */}
                   <div className="flex items-center gap-4 px-6 py-4 rounded-xl flex-1 min-w-[140px] hidden sm:flex">
                       <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 shadow-sm">
                         <Zap size={18} strokeWidth={1.5} />
                      </div>
                      <div className="text-left">
                         <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Latency</div>
                         <div className="text-sm font-semibold text-gray-900">12ms <span className="text-gray-300 font-normal">avg</span></div>
                      </div>
                   </div>

                   {/* Divider */}
                   <div className="w-px h-12 bg-gray-100 hidden md:block"></div>

                   {/* Status Node 3 */}
                   <div className="flex items-center gap-4 px-6 py-4 rounded-xl flex-1 min-w-[140px] hidden md:flex">
                       <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 shadow-sm">
                         <CheckCircle2 size={18} strokeWidth={1.5} />
                      </div>
                      <div className="text-left">
                         <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Uptime</div>
                         <div className="text-sm font-semibold text-gray-900">99.99%</div>
                      </div>
                   </div>
                </div>
                
                {/* Glow effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[50%] bg-gray-200/50 rounded-full blur-3xl -z-10 opacity-60"></div>
             </div>
          </FadeIn>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 px-6 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Why Edgevix?"
            subtitle="We prioritize clarity over complexity, delivering solutions that integrate seamlessly into your existing operations."
            alignment="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Workflow,
                title: "Seamless Integration",
                desc: "Systems designed to fit your workflow, not force you to change it."
              },
              {
                icon: ShieldCheck,
                title: "Absolute Reliability",
                desc: "Uptime and consistency are not optional. We build for stability first."
              },
              {
                icon: Cpu,
                title: "Intelligent Automation",
                desc: "Reduce friction in your operations with precisely targeted logic."
              }
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 100}>
                <Card className="h-full">
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-gray-900 shadow-sm border border-gray-100">
                    <item.icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlight */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-4xl font-medium tracking-tight text-gray-900 mb-6">
                From chaotic data to <br />
                <span className="text-gray-400">clarity and control.</span>
              </h2>
              <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                Most organizations drown in data but starve for insight. We construct the pipelines and dashboards that turn raw input into actionable strategy, without the noise.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Real-time operational visibility",
                  "Automated compliance checks",
                  "Legacy system unification"
                ].map((li, i) => (
                  <li key={i} className="flex items-center text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-900 mr-3"></div>
                    {li}
                  </li>
                ))}
              </ul>
              <Link to="/solutions">
                <Button variant="secondary" withArrow>View Solutions</Button>
              </Link>
            </FadeIn>
            <FadeIn delay={200}>
               {/* Visual Representation of "System" */}
              <div className="relative aspect-square md:aspect-[4/3] bg-gray-100/30 rounded-[2rem] shadow-card-depth p-8 flex items-center justify-center border border-gray-200/50 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-30"></div>
                
                {/* Visual Elements */}
                <div className="relative z-10 w-full max-w-sm">
                   {/* Top Row */}
                   <div className="flex gap-4 mb-4">
                      {/* Status Card */}
                      <div className="flex-1 bg-white rounded-2xl border border-white shadow-card-depth p-5 flex flex-col justify-between h-32 relative group transition-transform duration-500 hover:-translate-y-1">
                         <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse"></div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</span>
                         </div>
                         <div className="space-y-2">
                            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-full bg-gray-900 w-[92%] rounded-full"></div>
                            </div>
                            <div className="h-1.5 w-1/2 bg-gray-100 rounded-full"></div>
                         </div>
                         <div className="flex justify-between items-end">
                            <span className="text-2xl font-bold text-gray-900 tracking-tight">99.9%</span>
                         </div>
                      </div>
                      
                      {/* Processor Card */}
                      <div className="w-32 bg-gray-900 rounded-2xl border border-gray-800 shadow-card-depth p-4 flex flex-col items-center justify-center h-32 text-white relative overflow-hidden group transition-transform duration-500 hover:-translate-y-1">
                         <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                         <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center mb-3 shadow-inner">
                            <Zap size={20} className="text-yellow-400" fill="currentColor" />
                         </div>
                         <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Active</span>
                      </div>
                   </div>

                   {/* Bottom Row: Analytics */}
                   <div className="h-40 w-full bg-white rounded-2xl border border-white shadow-card-depth p-6 flex flex-col relative overflow-hidden transition-transform duration-500 hover:-translate-y-1">
                      <div className="flex justify-between items-center mb-4 relative z-10">
                         <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">System Throughput</span>
                         <span className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">+24%</span>
                      </div>
                      <div className="flex items-end justify-between gap-1.5 h-full relative z-10 mt-2">
                         {[35, 50, 45, 75, 60, 85, 70, 95, 100].map((h, i) => (
                           <div key={i} className="w-full bg-gray-900 rounded-t-[2px]" style={{ height: `${h}%`, opacity: 0.2 + (i * 0.08) }}></div>
                         ))}
                      </div>
                   </div>
                </div>

                {/* Soft ambient glow behind elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gray-200/40 rounded-full blur-3xl -z-0 pointer-events-none"></div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gray-900 text-white rounded-t-[3rem] mt-12 relative overflow-hidden">
        {/* Abstract shapes in CTA background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-800/30 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-medium mb-8">Ready to build something lasting?</h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              No sales pressure. No jargon. Just a conversation about your infrastructure needs.
            </p>
            <Link to="/contact">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 shadow-[0_10px_20px_rgba(255,255,255,0.1)]">
                Start the Conversation
              </button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}