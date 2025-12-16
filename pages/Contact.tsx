import React, { useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { Card, SectionHeader, FadeIn, Button } from '../components/UI';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you. We will be in touch shortly.');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24">
      <div className="py-16 md:py-24">
        <FadeIn>
          <SectionHeader
            title="Get in Touch"
            subtitle="Start a conversation about your system needs. No sales pressure, just engineering solutions."
            alignment="center"
          />
        </FadeIn>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <FadeIn delay={100}>
          <Card className="h-full p-8 md:p-12">
            <h3 className="text-xl font-medium text-gray-900 mb-8">Contact Information</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-600 shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Email Us</p>
                  <a href="mailto:hello@edgevix.com" className="text-gray-500 hover:text-gray-900 transition-colors">hello@edgevix.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-600 shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Headquarters</p>
                  <p className="text-gray-500">
                    1200 Innovation Way, Suite 400<br />
                    San Francisco, CA 94103
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-gray-100">
              <p className="text-sm text-gray-400">
                Operating hours:<br />
                Mon-Fri, 9am - 6pm PST
              </p>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={200}>
          <Card className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-gray-400 focus:ring-0 outline-none transition-all text-gray-900"
                  placeholder="Jane Doe"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-gray-400 focus:ring-0 outline-none transition-all text-gray-900"
                  placeholder="jane@company.com"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">How can we help?</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-gray-400 focus:ring-0 outline-none transition-all text-gray-900 resize-none"
                  placeholder="Tell us about your project..."
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                ></textarea>
              </div>

              <Button variant="primary" className="w-full">Send Message</Button>
            </form>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
