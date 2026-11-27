import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import logoLight from '../assets/logo-light.png';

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
    <footer className="bg-[#000000] text-white border-t-[3px] border-[#F37021]">
      <div className="mx-auto max-w-[1220px] px-6 sm:px-10 pt-12 pb-12 md:pt-14 md:pb-14">
        {/* Top Row: Connect With Us + White/Orange Logo */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12 md:mb-14">
          <h2 className="text-[24px] md:text-[28px] font-semibold tracking-tight text-white">
            Connect With Us
          </h2>
          <Link
            to="/"
            onClick={(e) => handleLinkClick('/', undefined, e)}
            className="inline-block shrink-0"
            aria-label="The Ad Company"
          >
            <img
              src={logoLight}
              alt="THE AD COMPANY.ae"
              className="h-9 md:h-10 w-auto object-contain"
            />
          </Link>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Menu */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-[22px] md:text-[26px] font-light text-white mb-6 md:mb-8">
                Menu
              </h3>
              <ul className="space-y-1.5">
                {FOOTER_MENU.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.hash ? `/#${item.hash}` : item.to}
                      onClick={(e) => handleLinkClick(item.to, item.hash, e)}
                      className="text-[16px] md:text-[17px] font-light text-[#D4D4D4] hover:text-[#F37021] transition-colors leading-relaxed"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-10 md:mt-14 text-[15px] md:text-[16px] font-light text-white/90">
              Theadcompany@ 2025
            </p>
          </div>

          {/* Column 2: Get Social */}
          <div>
            <h3 className="text-[22px] md:text-[26px] font-light text-white mb-6 md:mb-8">
              Get Social
            </h3>
            <div className="grid grid-cols-2 gap-3.5 w-fit">
              {/* Dribbble / Web */}
              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Dribbble"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F37021] transition-colors"
              >
                <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
                  <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
                  <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
                </svg>
              </a>

              {/* Behance */}
              <a
                href="https://www.behance.net"
                target="_blank"
                rel="noreferrer"
                aria-label="Behance"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F37021] transition-colors"
              >
                <span className="text-[13px] font-extrabold tracking-tight leading-none">
                  Bē
                </span>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F37021] transition-colors"
              >
                <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F37021] transition-colors"
              >
                <svg className="h-[16px] w-[16px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-[22px] md:text-[26px] font-light text-white mb-6 md:mb-8">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@theadcompany.ae"
                  className="group inline-flex items-center gap-3.5 text-[15px] md:text-[16px] font-light text-white hover:text-[#F37021] transition-colors"
                >
                  <Mail className="h-5 w-5 shrink-0 text-white group-hover:text-[#F37021] transition-colors" />
                  <span>info@theadcompany.ae</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+971545338060"
                  className="group inline-flex items-center gap-3.5 text-[15px] md:text-[16px] font-light text-white hover:text-[#F37021] transition-colors"
                >
                  <Phone className="h-5 w-5 shrink-0 text-white group-hover:text-[#F37021] transition-colors" />
                  <span>+971 54 533 8060</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/971545332771"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3.5 text-[15px] md:text-[16px] font-light text-white hover:text-[#F37021] transition-colors"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 text-white group-hover:text-[#F37021] transition-colors" />
                  <span>+971 54 533 2771</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Location */}
          <div>
            <h3 className="text-[22px] md:text-[26px] font-light text-white mb-6 md:mb-8">
              Location
            </h3>
            <div className="inline-flex items-start gap-3 text-[15px] md:text-[16px] font-light text-[#D4D4D4] leading-relaxed">
              <MapPin className="h-5 w-5 shrink-0 text-[#F37021] mt-1" />
              <div>
                <p className="text-white">Theadcompany, DIP</p>
                <p>Dubai, UAE</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
