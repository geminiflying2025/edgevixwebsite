import React, { useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { Card, SectionHeader, FadeIn, Button } from '../components/UI';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // EmailJS配置 - 请替换为您的实际配置
  // 方式1: 直接在这里替换（不推荐，会暴露在代码中）
  // 方式2: 使用环境变量（推荐）- 创建 .env 文件并添加：
  // VITE_EMAILJS_SERVICE_ID=your_service_id
  // VITE_EMAILJS_TEMPLATE_ID=your_template_id
  // VITE_EMAILJS_PUBLIC_KEY=your_public_key
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // 初始化EmailJS（只需要调用一次）
      emailjs.init(EMAILJS_PUBLIC_KEY);

      // 发送邮件
      // 注意：EmailJS模板中使用的变量名必须与这里发送的变量名完全匹配
      const templateParams = {
        name: formState.name,
        email: formState.email,
        message: formState.message,
        // 同时发送其他格式以确保兼容性
        user_name: formState.name,
        user_email: formState.email,
        from_name: formState.name,
        from_email: formState.email,
        reply_to: formState.email,
      };

      // 调试：打印发送的参数（开发环境）
      if (import.meta.env.DEV) {
        console.log('EmailJS Template Params:', templateParams);
      }

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      // 成功
      setSubmitStatus('success');
      setFormState({ name: '', email: '', message: '' });
      
      // 3秒后重置状态
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 3000);
    } catch (error) {
      console.error('EmailJS error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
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
                  <a href="mailto:contactus@edgevix.com" className="text-gray-500 hover:text-gray-900 transition-colors">contactus@edgevix.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-600 shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Headquarters</p>
                  <p className="text-gray-500">
                    1/F, Tai Cheong Industrial Building,<br />
                    56 Hoi Yuen Road, Kwun Tong,<br />
                    Hong Kong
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

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 transform active:scale-95 bg-gradient-to-b from-gray-800 to-gray-900 text-white shadow-btn-primary hover:shadow-btn-primary-hover border-t border-gray-700/50 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting 
                  ? 'Sending...' 
                  : submitStatus === 'success' 
                    ? 'Message Sent ✓' 
                    : submitStatus === 'error'
                      ? 'Error - Try Again'
                      : 'Send Message'}
              </button>
              
              {submitStatus === 'success' && (
                <p className="text-sm text-emerald-600 text-center mt-2">
                  Thank you. We will be in touch shortly.
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="text-sm text-red-600 text-center mt-2">
                  Failed to send message. Please try again or email us directly.
                </p>
              )}
            </form>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
