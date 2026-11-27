import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Power,
  Phone,
  Globe,
  Mail,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

import heroBanner from '../assets/hero-banner.png';
import heroDrone from '../assets/hero-drone.png';
import aboutSculpture from '../assets/about-sculpture.png';
import darkWaveBg from '../assets/dark-wave-bg.jpg';

import svcAiImg from '../assets/svc-ai.png';
import svcDigitalImg from '../assets/svc-digital.png';
import svcGamingImg from '../assets/svc-gaming.png';
import iconAi from '../assets/icon-ai.png';
import iconDigital from '../assets/icon-digital.png';
import iconGaming from '../assets/icon-gaming.png';

import work01 from '../assets/workfolio/work-01.jpg';
import work02 from '../assets/workfolio/work-02.jpg';
import work03 from '../assets/workfolio/work-03.jpg';
import work04 from '../assets/workfolio/work-04.jpg';

const SERVICES_CARDS = [
  {
    title: 'Ai Generator',
    image: svcAiImg,
    icon: iconAi,
    alt: 'AI Generator visual',
  },
  {
    title: 'Digital Assistants',
    image: svcDigitalImg,
    icon: iconDigital,
    alt: 'Digital Assistants visual',
  },
  {
    title: 'Gaming Solutions',
    image: svcGamingImg,
    icon: iconGaming,
    alt: 'Gaming Solutions visual',
  },
];

const WORKFOLIO_SLIDES = [
  { src: work01, title: 'Pet Shop — Wash & Groom Branding' },
  { src: work02, title: 'Green — Farm Fresh Groceries' },
  { src: work03, title: 'Gaming — Character & Campaign Art' },
  { src: work04, title: 'Bourné — Packaging & Brand Identity' },
];

const SECTION_TITLE =
  'text-[32px] sm:text-[42px] lg:text-[52px] tracking-[-0.015em] leading-none text-white';

const FIELD =
  'w-full border border-[#8E8E8E]/80 bg-white px-4 text-[14px] lg:text-[15px] text-[#222222] placeholder:text-[#9A9A9A] focus:border-[#F37021] focus:outline-none transition-colors';

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % WORKFOLIO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* ================= HERO BANNER ================= */}
      <section className="relative z-10 bg-[#D9DBDB] overflow-hidden">
        <div className="relative w-full min-h-[500px] sm:min-h-[580px] lg:min-h-0 lg:aspect-[1440/710] flex items-center">
          <img
            src={heroBanner}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-right-top select-none pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#E6E8E8]/85 via-[#E6E8E8]/40 to-transparent lg:hidden pointer-events-none" />

          {/* Floating Drone */}
          <img
            src={heroDrone}
            alt="Creative Drone"
            className="animate-drone-float pointer-events-none select-none hidden sm:block absolute top-[4%] lg:top-[5.5%] left-[33%] md:left-[33.5%] w-[180px] md:w-[240px] lg:w-[24.5%] z-10 drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)]"
          />

          {/* Hero Copy & CTA */}
          <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-[128px] py-16 md:py-20 lg:pt-[145px] lg:pb-[64px]">
            <div className="max-w-[540px] lg:max-w-[640px]">
              <h1 className="font-display font-extrabold text-[#000000] text-[46px] sm:text-[62px] md:text-[74px] lg:text-[88px] xl:text-[96px] leading-[0.98] tracking-[-0.03em]">
                Curiosity
                <br />
                Ignited,
              </h1>

              <p className="mt-5 sm:mt-6 lg:mt-7 text-[11px] sm:text-[12.5px] lg:text-[13.5px] font-normal tracking-[0.48em] lg:tracking-[0.68em] text-[#2A2A2A] uppercase">
                ADVERTISING COMPANY
              </p>

              <div className="mt-8 sm:mt-10 lg:mt-[68px] flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-9">
                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F58020] hover:bg-[#F37021] px-5 py-2 text-[11px] font-semibold tracking-wider text-white uppercase shadow-[0_8px_20px_rgba(245,128,32,0.5)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none"
                >
                  <Power className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>GET STARTED</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('request-quote')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F58020] hover:bg-[#F37021] px-5 py-2 text-[11px] font-semibold tracking-wider text-white uppercase shadow-[0_8px_20px_rgba(245,128,32,0.5)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none"
                >
                  <Phone className="h-3.5 w-3.5 fill-white" />
                  <span>CONTACT US</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DARK ATMOSPHERIC SECTIONS ================= */}
      <div
        className="relative z-20 bg-[#1E1E1E] text-white"
        style={{
          backgroundImage: `url(${darkWaveBg})`,
          backgroundSize: '100% auto',
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* ================= ABOUT / HANDPICKED SECTION ================= */}
        <section
          id="about"
          className="relative z-30 mx-auto max-w-[1440px] px-6 sm:px-10 lg:pl-[48px] xl:pl-[72px] lg:pr-[72px] pt-0 pb-16 sm:pb-20 lg:pb-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[580px_minmax(0,1fr)] xl:grid-cols-[630px_minmax(0,1fr)] items-center gap-8 lg:gap-[48px] xl:gap-[64px]">
            {/* Left: Paper Sculpture — larger scale & overlaps hero bottom edge */}
            <div className="relative z-30 -mt-12 sm:-mt-16 lg:-mt-[88px] xl:-mt-[105px] flex justify-center lg:justify-start">
              <img
                src={aboutSculpture}
                alt="Handpicked Heart-Powered Sculpture"
                className="w-[90%] sm:w-[74%] lg:w-[580px] xl:w-[630px] max-w-none h-auto object-contain drop-shadow-[0_24px_50px_rgba(0,0,0,0.6)]"
              />
            </div>

            {/* Right: Copy */}
            <div className="pt-2 lg:pt-6">
              <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-medium text-white mb-2.5 lg:mb-3">
                Crafted to Stand Out.
              </p>

              <h2 className="font-display font-extrabold text-[38px] sm:text-[48px] lg:text-[54px] xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white mb-8 sm:mb-10 lg:mb-11">
                Handpicked.
                <br />
                <span className="text-[#F6801F]">Heart</span>-Powered.
              </h2>

              <h3 className="text-[16px] sm:text-[18px] lg:text-[19px] font-semibold text-white mb-3">
                About Us
              </h3>

              <p className="text-[14px] sm:text-[15px] lg:text-[14.5px] font-light leading-[1.6] text-white/85 max-w-[510px]">
                We are a young and vibrant creative marketing agency based in
                Dubai. Driven by passion and powered by innovation, we bring
                bold ideas to life through cutting-edge content creation,
                AI-generated visuals, immersive gaming experiences, sleek web
                design, and high-impact video production.
              </p>
            </div>
          </div>
        </section>

        {/* ================= OUR SERVICES SECTION ================= */}
        <section
          id="services"
          className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10 py-12 sm:py-16 lg:pt-[72px] lg:pb-[88px] scroll-mt-28"
        >
          <h2 className={`${SECTION_TITLE} mb-10 sm:mb-12 lg:mb-14`}>
            <span className="font-light">OUR </span>
            <span className="font-display font-extrabold">SERVICES</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 items-end gap-12 md:gap-8 lg:gap-10">
            {SERVICES_CARDS.map((card) => (
              <Link
                key={card.title}
                to="/services"
                className="group flex flex-col items-start focus:outline-none"
              >
                <div className="relative w-full h-[240px] sm:h-[260px] lg:h-[285px] flex items-end justify-center">
                  <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0)_72%)] transition-opacity duration-300 group-hover:opacity-100" />
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="relative z-10 max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:-translate-y-1.5"
                  />
                </div>

                <div className="mt-5 lg:mt-6 flex items-center gap-3.5 w-full pl-1">
                  <img
                    src={card.icon}
                    alt=""
                    aria-hidden="true"
                    className="h-9 w-9 lg:h-10 lg:w-10 shrink-0 rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="text-[13.5px] lg:text-[14px] font-semibold tracking-tight text-white/95 group-hover:text-[#F37021] transition-colors">
                    {card.title}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ================= WORKFOLIO SECTION ================= */}
        <section
          id="workfolio"
          className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10 py-14 sm:py-20 lg:py-[84px] scroll-mt-28"
        >
          <h2 className={`${SECTION_TITLE} mb-8 sm:mb-10 lg:mb-12`}>
            <span className="font-display font-extrabold">WORK</span>
            <span className="font-light">FOLIO</span>
          </h2>

          <div
            className="group relative w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_rgba(0,0,0,0.5)] bg-[#141414]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Full uncropped image container */}
            <div className="relative w-full grid">
              {WORKFOLIO_SLIDES.map((slide, idx) => (
                <img
                  key={slide.title}
                  src={slide.src}
                  alt={slide.title}
                  className={`col-start-1 row-start-1 w-full h-auto object-contain transition-opacity duration-700 ${idx === activeSlide
                      ? 'opacity-100 pointer-events-auto'
                      : 'opacity-0 pointer-events-none'
                    }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveSlide(
                  (prev) =>
                    (prev - 1 + WORKFOLIO_SLIDES.length) %
                    WORKFOLIO_SLIDES.length
                )
              }
              aria-label="Previous workfolio slide"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white opacity-0 group-hover:opacity-100 hover:bg-[#F37021] transition-all duration-200 focus:opacity-100 focus:outline-none"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev + 1) % WORKFOLIO_SLIDES.length)
              }
              aria-label="Next workfolio slide"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white opacity-0 group-hover:opacity-100 hover:bg-[#F37021] transition-all duration-200 focus:opacity-100 focus:outline-none"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-sm">
              {WORKFOLIO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show ${slide.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${idx === activeSlide
                      ? 'w-6 bg-[#F37021]'
                      : 'w-2 bg-white/60 hover:bg-white'
                    }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ================= REQUEST A QUOTE SECTION ================= */}
        <section
          id="request-quote"
          className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-[64px] lg:pb-[110px] scroll-mt-28"
        >
          <h2 className={`${SECTION_TITLE} mb-8 sm:mb-10 lg:mb-12`}>
            <span className="font-light">REQUEST A </span>
            <span className="font-display font-extrabold">QUOTE</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[62%_38%] overflow-hidden rounded-[18px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            {/* Left White Form Panel */}
            <div className="bg-white p-7 sm:p-10 lg:pt-[62px] lg:px-[56px] lg:pb-[34px]">
              <form onSubmit={handleQuoteSubmit} className="flex flex-col">
                <div>
                  <label htmlFor="quote-name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your Name"
                    className={`${FIELD} h-12 lg:h-[54px]`}
                  />
                </div>

                <div className="mt-4 lg:mt-5">
                  <label htmlFor="quote-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Email Address"
                    className={`${FIELD} h-12 lg:h-[54px]`}
                  />
                </div>

                <div className="mt-4 lg:mt-5">
                  <label htmlFor="quote-subject" className="sr-only">
                    Subject
                  </label>
                  <input
                    id="quote-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Subject / Service"
                    className={`${FIELD} h-10 lg:h-[38px]`}
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="quote-message" className="sr-only">
                    Project Details
                  </label>
                  <textarea
                    id="quote-message"
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us about your project..."
                    className={`${FIELD} h-36 lg:h-[168px] resize-none py-3.5`}
                  />
                </div>

                <div className="mt-4 lg:mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="h-[28px] rounded-[4px] bg-[#BDBDBD] hover:bg-[#F37021] px-4 text-[12px] font-normal text-white transition-colors duration-200 focus:outline-none"
                  >
                    Send
                  </button>

                  {submitted && (
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2E7D32]">
                      <CheckCircle2 className="h-4 w-4" />
                      Thank you! Our Dubai team will get back to you shortly.
                    </span>
                  )}
                </div>
              </form>
            </div>

            {/* Right Orange Contact Info Panel */}
            <div className="bg-[#F37021] text-white p-7 sm:p-10 lg:px-[44px] lg:py-[52px] flex flex-col justify-between rounded-b-[18px] lg:rounded-b-none lg:rounded-r-[18px]">
              <div>
                <h3 className="text-[20px] sm:text-[22px] lg:text-[24px] font-semibold tracking-tight mb-7 lg:mb-10">
                  Contact Info
                </h3>

                <ul className="space-y-5 sm:space-y-6 lg:space-y-8 text-[14px] sm:text-[15px] lg:text-[15.5px] font-medium">
                  <li className="flex items-start gap-3.5">
                    <Globe className="h-5 w-5 shrink-0 mt-0.5 text-white" />
                    <span className="leading-snug">
                      Theadcompany, DIP
                      <br />
                      Dubai, UAE
                    </span>
                  </li>

                  <li>
                    <a
                      href="mailto:info@theadcompany.ae"
                      className="flex items-center gap-3.5 hover:opacity-85 transition-opacity"
                    >
                      <Mail className="h-5 w-5 shrink-0 text-white" />
                      <span>info@theadcompany.ae</span>
                    </a>
                  </li>

                  <li>
                    <a
                      href="tel:+971545338060"
                      className="flex items-center gap-3.5 hover:opacity-85 transition-opacity"
                    >
                      <Phone className="h-5 w-5 shrink-0 fill-white text-white" />
                      <span>+971 54 533 8060</span>
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://wa.me/971545332771"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3.5 hover:opacity-85 transition-opacity"
                    >
                      <MessageCircle className="h-5 w-5 shrink-0 text-white" />
                      <span>+971 54 533 2771</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mt-10 pt-2">
                <p className="text-[13px] lg:text-[14px] font-medium mb-2.5">
                  Follow on:
                </p>
                <div className="flex items-center gap-3.5">
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="hover:opacity-80 transition-opacity"
                  >
                    <svg
                      className="h-5 w-5 lg:h-[22px] lg:w-[22px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>

                  <a
                    href="https://www.behance.net"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Behance"
                    className="text-[20px] lg:text-[22px] font-extrabold tracking-tight leading-none hover:opacity-80 transition-opacity"
                  >
                    Bē
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}