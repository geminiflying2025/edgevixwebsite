import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { Logo } from './Logo';

const links = [
  ['/products', 'Products & Labs'],
  ['/services', 'Services'],
  ['/about', 'About'],
];

function useTheme() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    const followSystem = () => {
      try {
        if (localStorage.getItem('edgevix-theme')) return;
      } catch {
        /* No storage */
      }
      setDark(media.matches);
    };
    media.addEventListener('change', followSystem);
    return () => media.removeEventListener('change', followSystem);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);
  function toggle() {
    try {
      localStorage.setItem('edgevix-theme', dark ? 'light' : 'dark');
    } catch {
      /* Current tab only */
    }
    setDark(!dark);
  }
  return { dark, toggle };
}

export function Layout({ children }: { children: ReactNode }) {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Element && !event.target.closest('.masthead')) setOpen(false);
    }
    document.addEventListener('pointerdown', closeOutside);
    navigation.current?.querySelector('a')?.focus({ preventScroll: true });
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  const top = () => {
    window.scrollTo({
      top: 0,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
    document.querySelector('main')?.focus({ preventScroll: true });
  };

  return (
    <>
      <header
        className="masthead"
        onKeyDown={(e) => {
          if (e.key === 'Escape' && open) {
            setOpen(false);
            trigger.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <div className="wrap header-row">
          <Logo dark={dark} />
          <nav
            ref={navigation}
            id="site-nav"
            aria-label="Main"
            className={open ? 'expanded' : ''}
            onClick={() => setOpen(false)}
          >
            {links.map(([url, text]) => (
              <NavLink key={url} to={url}>
                {text}
              </NavLink>
            ))}
            <a href="/support/">Support</a>
            <Link className="mobile-contact" to="/contact">
              Contact us <ArrowUpRight size={17} />
            </Link>
          </nav>
          <div className="nav-actions">
            <button className="icon-action theme-toggle" aria-label={label} title={label} onClick={toggle}>
              {dark ? <Sun /> : <Moon />}
            </button>
            <Link className="button button-outline contact-link" to="/contact">
              Contact us <ArrowUpRight />
            </Link>
            <button
              ref={trigger}
              className="icon-action menu-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main tabIndex={-1}>{children}</main>
      <footer className="wrap site-footer">
        <div className="footer-row">
          <Logo dark={dark} />
          <span className="location">Hong Kong</span>
          <nav aria-label="Footer">
            <Link to="/about">About</Link>
            <Link to="/how-we-work">How we work</Link>
            <a href="/support/">Support</a>
            <a href="/privacy/">Privacy policy</a>
          </nav>
          <a className="text-link" href="mailto:contactus@edgevix.com">
            contactus@edgevix.com <ArrowUpRight />
          </a>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Edgevix Technology Limited</span>
          <button onClick={top}>
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </footer>
    </>
  );
}
