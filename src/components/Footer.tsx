import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import logoLight from '../assets/logo-light.webp';

const FOOTER_MENU = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/', hash: 'workfolio' },
  { label: 'Services', to: '/services' },
  { label: 'Agency', to: '/agency' },
  { label: 'Connect', to: '/', hash: 'request-quote' },
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (to: string, hash?: string, e?: React.MouseEvent) => {
    if (hash) {
      e?.preventDefault();
      if (location.pathname === '/') {
        const el = document.getElementById(hash);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        navigate(`/#${hash}`, { replace: true });
      } else {
        navigate(`/#${hash}`);
      }
      return;
    }
    if (to === '/' && location.pathname === '/') {
      e?.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#000000] text-white border-t-[3px] lg:border-t-[0.2rem] border-[#F37021]">
      <div className="mx-auto max-w-[1220px] lg:max-w-[74rem] px-6 sm:px-10 lg:px-0 pt-12 pb-12 lg:pt-[3.75rem] lg:pb-[3.5rem]">
        {/* Top Row: Connect With Us + White/Orange Logo */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12 lg:mb-[3.5rem]">
          <p className="text-[24px] sm:text-[26px] lg:text-[1.85rem] font-semibold tracking-tight text-white">
            Connect With Us
          </p>
          <Link
            to="/"
            onClick={(e) => handleLinkClick('/', undefined, e)}
            className="inline-block shrink-0"
            aria-label="The Ad Company"
          >
            <img
              src={logoLight}
              alt="THE AD COMPANY.ae"
              className="h-9 sm:h-10 lg:h-[2.75rem] w-auto object-contain"
            />
          </Link>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-[2rem]">
          {/* Column 1: Menu */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-[22px] sm:text-[24px] lg:text-[1.75rem] font-light text-white mb-6 lg:mb-[2rem]">
                Menu
              </p>
              <ul className="space-y-1.5 lg:space-y-[0.45rem]">
                {FOOTER_MENU.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.hash ? `/#${item.hash}` : item.to}
                      onClick={(e) => handleLinkClick(item.to, item.hash, e)}
                      className="text-[16px] lg:text-[1.08rem] font-light text-[#D4D4D4] hover:text-[#F37021] transition-colors leading-relaxed"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <p className="hidden lg:block mt-[3.5rem] text-[1.08rem] font-light text-white/90">
              © {new Date().getFullYear()} The Ad Company. All rights reserved.
            </p>
          </div>

          {/* Column 2: Get Social (Active Channels Only) */}
          <div>
            <p className="text-[22px] sm:text-[24px] lg:text-[1.75rem] font-light text-white mb-6 lg:mb-[2rem]">
              Get Social
            </p>
            <div className="flex items-center gap-3.5 lg:gap-[0.9rem]">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/theadcompany.ae/?hl=en"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 lg:h-[2.6rem] lg:w-[2.6rem] items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F37021] transition-colors"
              >
                <svg className="h-[17px] w-[17px] lg:h-[1.1rem] lg:w-[1.1rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* Behance */}
              <a
                href="https://www.behance.net/Bintorobin"
                target="_blank"
                rel="noreferrer"
                aria-label="Behance"
                className="flex h-10 w-10 lg:h-[2.6rem] lg:w-[2.6rem] items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F37021] transition-colors"
              >
                <span className="text-[13px] lg:text-[0.85rem] font-extrabold tracking-tight leading-none">
                  Bē
                </span>
              </a>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div>
            <p className="text-[22px] sm:text-[24px] lg:text-[1.75rem] font-light text-white mb-6 lg:mb-[2rem]">
              Contact
            </p>
            <ul className="space-y-4 lg:space-y-[1.15rem]">
              <li>
                <a
                  href="mailto:info@theadcompany.ae"
                  className="group inline-flex items-center gap-3.5 lg:gap-[0.9rem] text-[15px] lg:text-[1.06rem] font-light text-white hover:text-[#F37021] transition-colors"
                >
                  <Mail className="h-5 w-5 lg:h-[1.25rem] lg:w-[1.25rem] shrink-0 text-white group-hover:text-[#F37021] transition-colors" />
                  <span>info@theadcompany.ae</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+971545338060"
                  className="group inline-flex items-center gap-3.5 lg:gap-[0.9rem] text-[15px] lg:text-[1.06rem] font-light text-white hover:text-[#F37021] transition-colors"
                >
                  <Phone className="h-5 w-5 lg:h-[1.25rem] lg:w-[1.25rem] shrink-0 text-white group-hover:text-[#F37021] transition-colors" />
                  <span>+971 54 533 8060</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/971545332771"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3.5 lg:gap-[0.9rem] text-[15px] lg:text-[1.06rem] font-light text-white hover:text-[#F37021] transition-colors"
                >
                  <MessageCircle className="h-5 w-5 lg:h-[1.25rem] lg:w-[1.25rem] shrink-0 text-white group-hover:text-[#F37021] transition-colors" />
                  <span>+971 54 533 2771</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Location */}
          <div>
            <p className="text-[22px] sm:text-[24px] lg:text-[1.75rem] font-light text-white mb-6 lg:mb-[2rem]">
              Location
            </p>
            <div className="inline-flex items-start gap-3 lg:gap-[0.75rem] text-[15px] lg:text-[1.06rem] font-light text-[#D4D4D4] leading-relaxed">
              <MapPin className="h-5 w-5 lg:h-[1.25rem] lg:w-[1.25rem] shrink-0 text-[#F37021] mt-1" />
              <div>
                <p className="text-white">
                  The Ad Company, Dubai South, Dubai, UAE
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Copyright (Last Position) */}
        <p className="lg:hidden mt-10 pt-6 border-t border-white/10 text-[15px] font-light text-white/90">
          © {new Date().getFullYear()} The Ad Company. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
