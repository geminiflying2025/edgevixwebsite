import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import Services from './pages/Services';
import Solutions from './pages/Solutions';
import HowWeWork from './pages/HowWeWork';
import About from './pages/About';
import Contact from './pages/Contact';
import './site.css';

const pages = [
  ['/', 'Web apps and custom software', Home],
  ['/products', 'Products & Labs', Products],
  ['/services', 'Services', Services],
  ['/solutions', 'Solutions', Solutions],
  ['/how-we-work', 'How we work', HowWeWork],
  ['/about', 'About', About],
  ['/contact', 'Contact', Contact],
] as const;

function PageView() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = pages.find(([path]) => path === pathname);
    document.title = (page?.[1] ?? 'Page not found') + ' — Edgevix Technology';
    window.scrollTo(0, 0);
    document.querySelector('main')?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <Layout>
      <Routes>
        {pages.map(([path, , Page]) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
        <Route
          path="*"
          element={
            <div className="wrap missing">
              <h1>Page not found</h1>
              <Link className="button button-primary" to="/">
                Return home
              </Link>
            </div>
          }
        />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <HashRouter>
      <PageView />
    </HashRouter>
  );
}
