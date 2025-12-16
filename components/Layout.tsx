import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Layers } from 'lucide-react';
import { Button } from './UI';

const navItems = [
  { label: 'Services', path: '/services' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'How We Work', path: '/how-we-work' },
  { label: 'About', path: '/about' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md border-gray-200/50 py-4'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center text-white transition-transform duration-500 group-hover:rotate-180 shadow-md">
            <Layers size={18} />
          </div>
          <span className="text-xl font-medium tracking-tight text-gray-900">Edgevix</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-medium transition-colors duration-300 ${
                location.pathname === item.path ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center">
           <Link to="/contact">
            <Button variant="primary" className="!py-2.5 !px-5 text-sm">Contact Us</Button>
           </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col gap-4 transition-all duration-300 origin-top shadow-xl ${
          mobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
        }`}
      >
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="text-lg font-medium text-gray-600 hover:text-gray-900"
          >
            {item.label}
          </Link>
        ))}
        <Link to="/contact" className="text-lg font-medium text-gray-900 mt-2">
          Contact Us
        </Link>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-white border-t border-gray-100 py-20 mt-20">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 bg-gray-900 rounded-md flex items-center justify-center text-white shadow-md">
              <Layers size={14} />
            </div>
            <span className="text-lg font-medium tracking-tight text-gray-900">Edgevix</span>
          </Link>
          <p className="text-sm text-gray-500 leading-relaxed">
            Systems built on the edge of possibility. <br />
            Engineered for clarity, execution, and long-term value.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-6 uppercase tracking-wider">Company</h4>
          <ul className="space-y-4">
            <li><Link to="/about" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">About</Link></li>
            <li><Link to="/how-we-work" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">How We Work</Link></li>
            <li><Link to="/contact" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-6 uppercase tracking-wider">Services</h4>
          <ul className="space-y-4">
            <li><Link to="/services" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">System Architecture</Link></li>
            <li><Link to="/services" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Workflow Automation</Link></li>
            <li><Link to="/solutions" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Enterprise Solutions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-6 uppercase tracking-wider">Connect</h4>
          <ul className="space-y-4">
             <li><a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">LinkedIn</a></li>
             <li><a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Twitter</a></li>
             <li><a href="mailto:hello@edgevix.com" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">hello@edgevix.com</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-20 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-400">© {new Date().getFullYear()} Edgevix Systems. All rights reserved.</p>
        <div className="flex gap-6">
          <span className="text-xs text-gray-400 cursor-pointer hover:text-gray-600">Privacy Policy</span>
          <span className="text-xs text-gray-400 cursor-pointer hover:text-gray-600">Terms of Service</span>
        </div>
      </div>
    </div>
  </footer>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Global Background Elements - Subtle Orbs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-gray-200/40 rounded-full blur-[120px] mix-blend-multiply opacity-70 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-slate-200/40 rounded-full blur-[120px] mix-blend-multiply opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-gray-100/50 rounded-full blur-[120px] mix-blend-multiply opacity-70 animate-blob animation-delay-4000"></div>
      </div>
      <Navbar />
      <main className="pt-24 min-h-[calc(100vh-400px)]">
        {children}
      </main>
      <Footer />
    </div>
  );
};