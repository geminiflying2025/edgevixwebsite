import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export const Button: React.FC<{
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  className?: string;
  withArrow?: boolean;
}> = ({ children, variant = 'primary', onClick, className = '', withArrow = false }) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 transform active:scale-95";
  const variants = {
    // Gradient background + top border highlight + rich shadow for 3D feel
    primary: "bg-gradient-to-b from-gray-800 to-gray-900 text-white shadow-btn-primary hover:shadow-btn-primary-hover border-t border-gray-700/50 hover:-translate-y-0.5",
    // Subtle gradient + white highlight inset
    secondary: "bg-gradient-to-b from-white to-gray-50 text-gray-900 border border-gray-200 shadow-btn-secondary hover:bg-white hover:border-gray-300 hover:shadow-md",
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
      {withArrow && <ArrowRight size={16} className="ml-2" />}
    </button>
  );
};

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}> = ({ children, className = '', hoverEffect = true }) => {
  return (
    <div
      className={`bg-gradient-to-br from-white to-gray-50/60 rounded-3xl p-8 border border-gray-100 shadow-card-depth relative overflow-hidden backdrop-blur-sm ${
        hoverEffect ? 'hover:shadow-card-depth-hover hover:translate-y-[-4px] transition-all duration-500 ease-out' : ''
      } ${className}`}
    >
      {/* Container for content to ensure it sits above any potential background effects */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
  className?: string;
}> = ({ title, subtitle, alignment = 'left', className = '' }) => (
  <div className={`mb-16 ${alignment === 'center' ? 'text-center' : 'text-left'} ${className}`}>
    <h2 className="text-3xl md:text-4xl font-medium text-gray-900 tracking-tight mb-4">{title}</h2>
    {subtitle && (
      <p className={`text-lg text-gray-500 max-w-2xl leading-relaxed ${alignment === 'center' ? 'mx-auto' : 'mx-auto lg:mx-0'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

export const FadeIn: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (domRef.current) observer.unobserve(domRef.current);
        }
      });
    }, { threshold: 0.1 });

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};