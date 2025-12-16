import React from 'react';
import { Card, SectionHeader, FadeIn } from '../components/UI';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      <div className="py-16 md:py-24">
        <FadeIn>
          <SectionHeader
            title="Philosophy"
            subtitle="We are a collective of engineers and systems thinkers dedicated to the art of execution."
          />
        </FadeIn>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        <FadeIn delay={100}>
          <div className="prose prose-lg prose-gray">
            <h3 className="text-2xl font-medium text-gray-900 mb-6">The Meaning of Edgevix</h3>
            <p className="text-gray-500 mb-6 leading-relaxed">
              The name "Edgevix" is derived from two concepts: "Edge" representing the frontier of technical possibility, and "Vis" (Latin for force or strength).
            </p>
            <p className="text-gray-500 mb-6 leading-relaxed">
              We believe that true innovation happens not in the flashy demos, but at the edge where complex systems meet the real world. That is where friction occurs, and that is where we thrive.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Our slogan, <strong>"Built on the edge of possibility,"</strong> is not about hype. It is about taking the most advanced tools available—automation, data synthesis, distributed computing—and tempering them into reliable, workaday tools that drive your business forward.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="grid grid-cols-1 gap-6">
            <Card className="bg-gray-900 text-white border-none shadow-xl">
              <h4 className="text-xl font-medium mb-3">Quiet Confidence</h4>
              <p className="text-gray-400">
                We let our work speak. We prioritize clean code, documentation, and stability over marketing buzzwords.
              </p>
            </Card>
            <Card>
              <h4 className="text-xl font-medium text-gray-900 mb-3">Long-Term Thinking</h4>
              <p className="text-gray-500">
                We don't build quick fixes. We build foundations that you can build upon for the next decade.
              </p>
            </Card>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
