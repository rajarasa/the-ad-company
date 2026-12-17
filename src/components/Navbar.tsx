import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Mail, Phone } from 'lucide-react';
import logoDark from '../assets/logo-dark.webp';
import logoLight from '../assets/logo-light.webp';

interface NavItem {
  label: string;
  to: string;
  hash?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/', hash: 'workfolio' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/agency' },
  { label: 'Connect', to: '/', hash: 'request-quote' },
];

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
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
    setSidebarOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sidebarOpen]);

  const handleNavClick = (item: NavItem, e: React.MouseEvent) => {
    if (item.hash) {
      e.preventDefault();
      setSidebarOpen(false);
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
      setSidebarOpen(false);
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
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isHome
            ? scrolled
              ? 'bg-[#D9DBDB]/95 backdrop-blur-md shadow-sm'
              : 'bg-[#D9DBDB]'
            : scrolled
              ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-black/5'
              : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-[72px] md:h-[5.75rem] max-w-[1280px] lg:max-w-[74rem] items-center justify-between px-5 sm:px-6 lg:px-0">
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
              className="h-8 sm:h-9 lg:h-[2.85rem] w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-8 lg:gap-[2.75rem]"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              const target = item.hash ? `/#${item.hash}` : item.to;
              return (
                <Link
                  key={item.label}
                  to={target}
                  onClick={(e) => handleNavClick(item, e)}
                  className={`relative text-[15px] lg:text-[0.98rem] font-medium tracking-wide transition-colors duration-200 py-1 ${
                    active
                      ? 'text-[#F37021]'
                      : 'text-[#333333] hover:text-[#F37021]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] lg:h-[0.125rem] bg-[#F37021] transition-all duration-200 ${
                      active ? 'w-full' : 'w-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile Sidebar Trigger */}
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-[#222222] hover:bg-black/5 focus:outline-none"
            aria-label="Open navigation sidebar"
            aria-expanded={sidebarOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Out Sidebar Overlay */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          sidebarOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!sidebarOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
          onClick={() => setSidebarOpen(false)}
        />

        {/* Right Sidebar Panel */}
        <aside
          className={`absolute top-0 right-0 flex h-full w-[290px] max-w-[84vw] flex-col justify-between bg-[#141414] text-white shadow-2xl border-l border-white/10 transition-transform duration-300 ease-out ${
            sidebarOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          aria-label="Mobile Sidebar Navigation"
        >
          <div>
            {/* Sidebar Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <Link
                to="/"
                onClick={() => setSidebarOpen(false)}
                aria-label="The Ad Company"
              >
                <img
                  src={logoLight}
                  alt="THE AD COMPANY.ae"
                  className="h-8 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white focus:outline-none"
                aria-label="Close navigation sidebar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Sidebar Links */}
            <nav className="flex flex-col px-4 py-6 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item);
                const target = item.hash ? `/#${item.hash}` : item.to;
                return (
                  <Link
                    key={item.label}
                    to={target}
                    onClick={(e) => handleNavClick(item, e)}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-[16px] font-medium transition-colors ${
                      active
                        ? 'bg-[#F37021]/15 text-[#F37021]'
                        : 'text-white/85 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F37021]" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer: Quick Contact & Active Socials Only */}
          <div className="border-t border-white/10 px-6 py-6 space-y-4">
            <div className="space-y-2.5 text-[13px] text-white/80">
              <a
                href="mailto:info@theadcompany.ae"
                className="flex items-center gap-2.5 hover:text-[#F37021] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#F37021] shrink-0" />
                <span>info@theadcompany.ae</span>
              </a>
              <a
                href="tel:+971545338060"
                className="flex items-center gap-2.5 hover:text-[#F37021] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#F37021] shrink-0" />
                <span>+971 54 533 8060</span>
              </a>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/theadcompany.ae/?hl=en"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F37021] transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://www.behance.net/Bintorobin"
                target="_blank"
                rel="noreferrer"
                aria-label="Behance"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F37021] transition-colors"
              >
                <span className="text-[12px] font-extrabold tracking-tight leading-none">
                  Bē
                </span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
