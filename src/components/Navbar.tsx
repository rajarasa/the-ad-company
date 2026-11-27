import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoDark from '../assets/logo-dark.png';

interface NavItem {
  label: string;
  to: string;
  hash?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/', hash: 'workfolio' },
  { label: 'Services', to: '/services' },
  { label: 'Agency', to: '/agency' },
  { label: 'Connect', to: '/', hash: 'request-quote' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (item: NavItem, e: React.MouseEvent) => {
    if (item.hash) {
      e.preventDefault();
      setMobileOpen(false);
      if (location.pathname === '/') {
        const el = document.getElementById(item.hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        navigate(`/#${item.hash}`, { replace: true });
      } else {
        navigate(`/#${item.hash}`);
      }
      return;
    }

    if (item.to === '/' && location.pathname === '/' && !location.hash) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  const isActive = (item: NavItem) => {
    if (item.hash) {
      return location.pathname === '/' && location.hash === `#${item.hash}`;
    }
    if (item.to === '/') {
      return location.pathname === '/' && !location.hash;
    }
    return location.pathname === item.to;
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isHome
          ? scrolled
            ? 'bg-[#D9DBDB]/95 backdrop-blur-md shadow-sm'
            : 'bg-[#D9DBDB]'
          : scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-black/5'
            : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 md:h-[92px] max-w-[1280px] items-center justify-between px-6 md:px-10">
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex items-center shrink-0 focus:outline-none"
          aria-label="The Ad Company Home"
        >
          <img
            src={logoDark}
            alt="THE AD COMPANY.ae"
            className="h-9 md:h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-9 lg:gap-11" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            const target = item.hash ? `/#${item.hash}` : item.to;
            return (
              <Link
                key={item.label}
                to={target}
                onClick={(e) => handleNavClick(item, e)}
                className={`relative text-[15px] font-medium tracking-wide transition-colors duration-200 py-1 ${
                  active
                    ? 'text-[#F37021]'
                    : 'text-[#333333] hover:text-[#F37021]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[2px] bg-[#F37021] transition-all duration-200 ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-[#222222] hover:bg-black/5 focus:outline-none"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? 'max-h-96 border-t border-black/10' : 'max-h-0'
        } ${isHome ? 'bg-[#D9DBDB]' : 'bg-white'}`}
      >
        <nav className="flex flex-col px-6 py-4 space-y-1" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            const target = item.hash ? `/#${item.hash}` : item.to;
            return (
              <Link
                key={item.label}
                to={target}
                onClick={(e) => handleNavClick(item, e)}
                className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                  active
                    ? 'bg-[#F37021]/10 text-[#F37021]'
                    : 'text-[#222222] hover:bg-black/5 hover:text-[#F37021]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
