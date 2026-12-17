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
  AlertCircle,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SeoHead from '../components/SeoHead';
import ServicesGlassShowcase from '../components/ServicesGlassShowcase';

import heroBanner from '../assets/hero-banner.webp';
import heroDrone from '../assets/hero-drone.webp';
import aboutSculpture from '../assets/about-sculpture.webp';
import darkWaveBg from '../assets/dark-wave-bg.webp';

import work01 from '../assets/workfolio/work-01.png';
import work02 from '../assets/workfolio/work-02.png';
import work03 from '../assets/workfolio/work-03.png';
import work04 from '../assets/workfolio/work-04.webp';
import work05 from '../assets/workfolio/work-05.webp';
import work06 from '../assets/workfolio/work-06.webp';
import work07 from '../assets/workfolio/work-07.webp';

const WORKFOLIO_SLIDES = [
  { src: work01, title: 'Petale Boutique — Boutique Branding & Visual Identity' },
  { src: work02, title: 'Car — Automotive Branding & Graphic Design' },
  { src: work03, title: 'Medical — Healthcare Branding & Graphic Design' },
  { src: work04, title: 'Pet Shop — Wash & Groom Branding' },
  { src: work05, title: 'Green — Farm Fresh Groceries' },
  { src: work06, title: 'Gaming — Character & Campaign Art' },
  { src: work07, title: 'Bourné — Packaging & Brand Identity' }
];

const SECTION_TITLE =
  'text-[32px] sm:text-[42px] lg:text-[3.5rem] tracking-[-0.015em] leading-none text-white';

const FIELD =
  'w-full border border-[#8E8E8E]/80 bg-white px-4 lg:px-[1rem] text-[14px] lg:text-[0.95rem] text-[#222222] placeholder:text-[#9A9A9A] focus:border-[#F37021] focus:outline-none transition-colors';

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % WORKFOLIO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        error?: string;
      } | null;

      if (!response.ok || !result?.success) {
        setSubmitStatus({
          type: 'error',
          text:
            result?.error ||
            'Unable to send your message right now. Please email info@theadcompany.ae directly.',
        });
        return;
      }

      setSubmitStatus({
        type: 'success',
        text:
          result.message ||
          'Thank you! Your inquiry has been sent to our Dubai team.',
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        text: 'Network error while sending your message. Please email info@theadcompany.ae directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full overflow-x-hidden">
      <SeoHead
        title="Creative & Digital Marketing Agency Dubai | The Ad Company"
        description="Creative and digital marketing agency in Dubai. We produce brand films, photography and AI video, and run social media and SEO for UAE brands."
        path="/"
      />
      {/* ================= HERO BANNER ================= */}
      <section className="relative z-10 bg-[#D9DBDB] overflow-hidden">
        <div className="relative w-full min-h-[460px] sm:min-h-[540px] lg:min-h-0 lg:aspect-[1920/1079] flex items-center">
          <img
            src={heroBanner}
            alt=""
            aria-hidden="true"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[82%_top] sm:object-right-top opacity-45 sm:opacity-75 lg:opacity-100 select-none pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#EAECEC]/95 via-[#E5E7E7]/75 to-transparent lg:hidden pointer-events-none" />

          {/* Floating Drone with pronounced up-to-down hover */}
          <img
            src={heroDrone}
            alt="Creative camera drone hovering in hero scene for The Ad Company Dubai"
            loading="eager"
            fetchPriority="high"
            className="animate-drone-float pointer-events-none select-none block absolute top-[5%] right-[4%] sm:right-auto sm:top-[6%] lg:top-[6.5%] sm:left-[44%] md:left-[40%] lg:left-[33%] w-[112px] sm:w-[160px] md:w-[215px] lg:w-[22.5rem] z-10 drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)]"
          />

          {/* Hero Copy & CTA */}
          <div className="relative z-20 mx-auto w-full lg:max-w-[74rem] px-6 sm:px-10 lg:px-0 pt-14 pb-16 sm:py-20 lg:py-0">
            <div className="animate-hero-fade max-w-[540px] lg:max-w-[42rem]">
              <p className="font-display font-extrabold text-[#000000] text-[44px] sm:text-[62px] md:text-[72px] lg:text-[6.25rem] leading-[0.98] tracking-[-0.03em]">
                Curiosity
                <br />
                Ignited,
              </p>

              <h1 className="mt-5 sm:mt-6 lg:mt-[1.85rem] text-[11px] sm:text-[12.5px] lg:text-[0.95rem] font-normal tracking-[0.22em] sm:tracking-[0.34em] lg:tracking-[0.42em] text-[#2A2A2A] uppercase">
                Creative &amp; Digital Marketing Agency in Dubai
              </h1>

              <div className="mt-8 sm:mt-10 lg:mt-[3.8rem] flex flex-wrap items-center gap-3.5 sm:gap-6 lg:gap-[2.15rem]">
                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="inline-flex items-center gap-2 lg:gap-[0.55rem] rounded-full bg-[#F58020] hover:bg-[#F37021] px-5 lg:px-[1.45rem] py-2 lg:py-[0.58rem] text-[11px] lg:text-[0.78rem] font-semibold tracking-wider text-white uppercase shadow-[0_8px_20px_rgba(245,128,32,0.5)] lg:shadow-[0_0.5rem_1.35rem_rgba(245,128,32,0.52)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none"
                >
                  <Power className="h-3.5 w-3.5 lg:h-[0.95rem] lg:w-[0.95rem] stroke-[2.5]" />
                  <span>GET STARTED</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('request-quote')}
                  className="inline-flex items-center gap-2 lg:gap-[0.55rem] rounded-full bg-[#F58020] hover:bg-[#F37021] px-5 lg:px-[1.45rem] py-2 lg:py-[0.58rem] text-[11px] lg:text-[0.78rem] font-semibold tracking-wider text-white uppercase shadow-[0_8px_20px_rgba(245,128,32,0.5)] lg:shadow-[0_0.5rem_1.35rem_rgba(245,128,32,0.52)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none"
                >
                  <Phone className="h-3.5 w-3.5 lg:h-[0.9rem] lg:w-[0.9rem] fill-white" />
                  <span>CONTACT US</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DARK ATMOSPHERIC SECTIONS ================= */}
      <div
        className="relative z-20 bg-[#1E1E1E] text-white bg-cover lg:bg-[length:100%_auto] bg-top bg-no-repeat"
        style={{
          backgroundImage: `url(${darkWaveBg})`,
        }}
      >
        {/* ================= ABOUT / HANDPICKED SECTION ================= */}
        <section
          id="about"
          className="relative z-30 w-full px-6 sm:px-10 lg:pl-0 lg:pr-[6rem] pt-10 sm:pt-12 lg:pt-0 pb-14 sm:pb-20 lg:pb-[2.5rem]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[44rem_minmax(0,1fr)] items-center gap-8 lg:gap-[3rem]">
            {/* Left: Paper Sculpture — full left-half proportion & hero overlap on desktop */}
            <Reveal
              delay={50}
              className="relative z-30 mt-0 lg:-mt-[7.25rem] lg:-ml-[1rem] flex justify-center lg:justify-start"
            >
              <img
                src={aboutSculpture}
                alt="Handcrafted origami paper sculpture representing The Ad Company Dubai"
                loading="lazy"
                decoding="async"
                className="w-[78%] sm:w-[60%] md:w-[50%] lg:w-[44rem] max-w-full h-auto object-contain drop-shadow-[0_24px_50px_rgba(0,0,0,0.6)]"
              />
            </Reveal>

            {/* Right: Copy */}
            <Reveal delay={160} className="pt-2 lg:pt-[3.5rem]">
              <p className="text-[16px] sm:text-[18px] lg:text-[1.42rem] font-semibold text-white mb-2.5 lg:mb-[0.85rem]">
                Crafted to Stand Out.
              </p>

              <p className="font-display font-extrabold text-[36px] sm:text-[46px] lg:text-[4.15rem] leading-[1.06] tracking-[-0.02em] text-white mb-7 sm:mb-9 lg:mb-[2.75rem]">
                Handpicked.
                <br />
                <span className="text-[#F6801F]">Heart</span>-Powered.
              </p>

              <h2 className="text-[16px] sm:text-[18px] lg:text-[1.35rem] font-semibold text-white mb-3 lg:mb-[0.85rem]">
                About The Ad Company
              </h2>

              <p className="text-[14px] sm:text-[15px] lg:text-[1.02rem] font-light leading-[1.65] text-white/90 max-w-[510px] lg:max-w-[36rem]">
                We are a young and vibrant creative marketing agency based in
                Dubai. Driven by passion and powered by innovation, we bring
                bold ideas to life through cutting-edge content creation,
                AI-generated visuals, social media management, SEO and
                high-impact video production.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ================= OUR SERVICES SECTION ================= */}
        <section
          id="services"
          className="relative z-10 mx-auto max-w-[1160px] lg:max-w-[74rem] px-6 sm:px-10 lg:px-0 py-12 sm:py-16 lg:pt-[4.5rem] lg:pb-[5.5rem] scroll-mt-28"
        >
          <Reveal>
            <h2 className={`${SECTION_TITLE} mb-8 sm:mb-10 lg:mb-[2.75rem]`}>
              <span className="font-light">Our Creative </span>
              <span className="font-display font-extrabold">Services</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <ServicesGlassShowcase
              onQuoteClick={() => scrollToSection('request-quote')}
            />
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-10 lg:mt-[3rem] divide-y divide-white/15 border-y border-white/15">
              {[
                {
                  title: 'Social Media Marketing',
                  summary:
                    'Content calendars · Reels · Community management · Paid social',
                  cta: 'Explore social media marketing',
                  to: '/services/social-media-management',
                },
                {
                  title: 'Videography',
                  summary:
                    'Brand films · Commercial shoots · Reels · Event highlights',
                  cta: 'Explore videography',
                  to: '/services/videography',
                },
                {
                  title: 'SEO Services',
                  summary:
                    'Technical audits · Keyword strategy · On-page optimisation · Monthly reports',
                  cta: 'Explore SEO services',
                  to: '/services/seo',
                },
                {
                  title: 'Commercial Photography',
                  summary:
                    'Product shoots · Fashion campaigns · Studio & location portraits · Retouching',
                  cta: 'Explore commercial photography',
                  to: '/services/photography',
                },
                {
                  title: 'AI Video Production',
                  summary:
                    'AI video ads · Brand characters · Custom worlds · Voiceover & edit',
                  cta: 'Explore AI video production',
                  to: '/services/ai-video-creation',
                },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-6 lg:py-[1.65rem] transition-colors hover:bg-white/[0.03] px-2 -mx-2 rounded-lg"
                >
                  <div>
                    <h3 className="font-display font-bold text-[21px] sm:text-[23px] lg:text-[1.45rem] tracking-tight text-white group-hover:text-[#F37021] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] lg:text-[0.95rem] font-light text-white/75">
                      {item.summary}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[13.5px] lg:text-[0.92rem] font-semibold text-[#F37021] group-hover:translate-x-1 transition-transform shrink-0">
                    <span>{item.cta} →</span>
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ================= WORKFOLIO SECTION ================= */}
        <section
          id="workfolio"
          className="relative z-10 mx-auto max-w-[1160px] lg:max-w-[74rem] px-6 sm:px-10 lg:px-0 py-14 sm:py-20 lg:py-[5rem] scroll-mt-28"
        >
          <Reveal>
            <p className="text-[11px] lg:text-[0.78rem] font-semibold tracking-[0.28em] text-[#F37021] uppercase mb-2 lg:mb-[0.65rem]">
              What we create
            </p>
            <h2 className={`${SECTION_TITLE} mb-8 sm:mb-10 lg:mb-[2.75rem]`}>
              <span className="font-light">Selected </span>
              <span className="font-display font-extrabold">Work</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="group relative w-full overflow-hidden rounded-[14px] sm:rounded-[18px] lg:rounded-[1.25rem] shadow-[0_24px_60px_rgba(0,0,0,0.5)] bg-[#141414]">
                {/* Full uncropped image container */}
                <div className="relative w-full grid">
                  {WORKFOLIO_SLIDES.map((slide, idx) => (
                    <img
                      key={slide.title}
                      src={slide.src}
                      alt={slide.title}
                      loading="lazy"
                      decoding="async"
                      className={`col-start-1 row-start-1 w-full h-auto object-contain transition-opacity duration-700 ${
                        idx === activeSlide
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
                  className="absolute left-2 sm:left-5 lg:left-[1.25rem] top-1/2 -translate-y-1/2 z-10 flex h-7 w-7 sm:h-10 sm:w-10 lg:h-[2.6rem] lg:w-[2.6rem] items-center justify-center rounded-full bg-black/45 text-white opacity-75 md:opacity-0 md:group-hover:opacity-100 hover:bg-[#F37021] transition-all duration-200 focus:opacity-100 focus:outline-none"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 lg:h-[1.25rem] lg:w-[1.25rem]" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide(
                      (prev) => (prev + 1) % WORKFOLIO_SLIDES.length
                    )
                  }
                  aria-label="Next workfolio slide"
                  className="absolute right-2 sm:right-5 lg:right-[1.25rem] top-1/2 -translate-y-1/2 z-10 flex h-7 w-7 sm:h-10 sm:w-10 lg:h-[2.6rem] lg:w-[2.6rem] items-center justify-center rounded-full bg-black/45 text-white opacity-75 md:opacity-0 md:group-hover:opacity-100 hover:bg-[#F37021] transition-all duration-200 focus:opacity-100 focus:outline-none"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 lg:h-[1.25rem] lg:w-[1.25rem]" />
                </button>

                {/* Desktop/tablet overlay dots */}
                <div className="hidden sm:flex absolute bottom-4 lg:bottom-[1rem] left-1/2 -translate-x-1/2 z-10 items-center gap-2 lg:gap-[0.5rem] rounded-full bg-black/45 px-3 lg:px-[0.75rem] py-1.5 lg:py-[0.4rem] backdrop-blur-sm">
                  {WORKFOLIO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.title}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Show ${slide.title}`}
                      className={`h-2 lg:h-[0.5rem] rounded-full transition-all duration-300 ${
                        idx === activeSlide
                          ? 'w-6 lg:w-[1.5rem] bg-[#F37021]'
                          : 'w-2 lg:w-[0.5rem] bg-white/60 hover:bg-white'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Mobile dots cleanly below artwork so image is unobstructed */}
              <div className="mt-4 flex sm:hidden items-center justify-center gap-2">
                {WORKFOLIO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show ${slide.title}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeSlide
                        ? 'w-6 bg-[#F37021]'
                        : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================= REQUEST A QUOTE SECTION ================= */}
        <section
          id="request-quote"
          className="relative z-10 mx-auto max-w-[1160px] lg:max-w-[74rem] px-6 sm:px-10 lg:px-0 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-[4rem] lg:pb-[7rem] scroll-mt-28"
        >
          <Reveal>
            <p className="text-[11px] lg:text-[0.78rem] font-semibold tracking-[0.28em] text-[#F37021] uppercase mb-2 lg:mb-[0.65rem]">
              Request a Quote
            </p>
            <h2 className={`${SECTION_TITLE} mb-8 sm:mb-10 lg:mb-[2.75rem]`}>
              <span className="font-light">Tell Us About Your </span>
              <span className="font-display font-extrabold">Project</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-[58%_42%] lg:grid-cols-[62%_38%] overflow-hidden rounded-[18px] lg:rounded-[1.25rem] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              {/* Left White Form Panel */}
              <div className="bg-white p-6 sm:p-9 md:p-8 lg:pt-[3.85rem] lg:px-[3.5rem] lg:pb-[2.25rem]">
                <form onSubmit={handleQuoteSubmit} className="flex flex-col">
                  {/* Honeypot field to silently block automated spam bots */}
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={(e) =>
                      setFormData({ ...formData, website: e.target.value })
                    }
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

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
                      className={`${FIELD} h-12 lg:h-[3.4rem]`}
                    />
                  </div>

                  <div className="mt-4 lg:mt-[1.3rem]">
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
                      className={`${FIELD} h-12 lg:h-[3.4rem]`}
                    />
                  </div>

                  <div className="mt-4 lg:mt-[1.3rem]">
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
                      className={`${FIELD} h-10 lg:h-[2.45rem]`}
                    />
                  </div>

                  <div className="mt-4 lg:mt-[1.1rem]">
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
                      className={`${FIELD} h-36 lg:h-[10.5rem] resize-none py-3.5 lg:py-[0.9rem]`}
                    />
                  </div>

                  <div className="mt-4 lg:mt-[1.3rem] flex flex-wrap items-center gap-4 lg:gap-[1rem]">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-[30px] lg:h-[2rem] rounded-[4px] lg:rounded-[0.25rem] bg-[#BDBDBD] hover:bg-[#F37021] disabled:opacity-60 disabled:cursor-not-allowed px-4 lg:px-[1.2rem] text-[12px] lg:text-[0.82rem] font-normal text-white transition-colors duration-200 focus:outline-none"
                    >
                      {isSubmitting ? 'Sending...' : 'Send'}
                    </button>

                    {submitStatus?.type === 'success' && (
                      <span className="inline-flex items-center gap-1.5 text-[13px] lg:text-[0.88rem] font-medium text-[#2E7D32]">
                        <CheckCircle2 className="h-4 w-4 lg:h-[1rem] lg:w-[1rem] shrink-0" />
                        {submitStatus.text}
                      </span>
                    )}

                    {submitStatus?.type === 'error' && (
                      <span className="inline-flex items-center gap-1.5 text-[13px] lg:text-[0.88rem] font-medium text-[#C62828]">
                        <AlertCircle className="h-4 w-4 lg:h-[1rem] lg:w-[1rem] shrink-0" />
                        {submitStatus.text}
                      </span>
                    )}
                  </div>
                </form>
              </div>

              {/* Right Orange Contact Info Panel */}
              <div className="bg-[#F37021] text-white p-6 sm:p-9 md:p-8 lg:px-[2.85rem] lg:py-[3.25rem] flex flex-col justify-between rounded-b-[18px] md:rounded-b-none md:rounded-r-[18px] lg:rounded-r-[1.25rem]">
                <div>
                  <p className="text-[20px] sm:text-[22px] lg:text-[1.6rem] font-semibold tracking-tight mb-7 lg:mb-[2.5rem]">
                    Contact Info
                  </p>

                  <ul className="space-y-5 sm:space-y-6 lg:space-y-[1.85rem] text-[14px] sm:text-[15px] lg:text-[1.02rem] font-medium">
                    <li className="flex items-start gap-3.5 lg:gap-[0.95rem]">
                      <Globe className="h-5 w-5 lg:h-[1.3rem] lg:w-[1.3rem] shrink-0 mt-0.5 text-white" />
                      <span className="leading-snug">
                        The Ad Company, Dubai South, Dubai, UAE
                      </span>
                    </li>

                    <li>
                      <a
                        href="mailto:info@theadcompany.ae"
                        className="flex items-center gap-3.5 lg:gap-[0.95rem] hover:opacity-85 transition-opacity break-all"
                      >
                        <Mail className="h-5 w-5 lg:h-[1.3rem] lg:w-[1.3rem] shrink-0 text-white" />
                        <span>info@theadcompany.ae</span>
                      </a>
                    </li>

                    <li>
                      <a
                        href="tel:+971545338060"
                        className="flex items-center gap-3.5 lg:gap-[0.95rem] hover:opacity-85 transition-opacity"
                      >
                        <Phone className="h-5 w-5 lg:h-[1.3rem] lg:w-[1.3rem] shrink-0 fill-white text-white" />
                        <span>+971 54 533 8060</span>
                      </a>
                    </li>

                    <li>
                      <a
                        href="https://wa.me/971545332771"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3.5 lg:gap-[0.95rem] hover:opacity-85 transition-opacity"
                      >
                        <MessageCircle className="h-5 w-5 lg:h-[1.3rem] lg:w-[1.3rem] shrink-0 text-white" />
                        <span>+971 54 533 2771</span>
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="mt-10 pt-2">
                  <p className="text-[13px] lg:text-[0.9rem] font-medium mb-2.5 lg:mb-[0.65rem]">
                    Follow on:
                  </p>
                  <div className="flex items-center gap-3.5 lg:gap-[0.9rem]">
                    <a
                      href="https://www.instagram.com/theadcompany.ae/?hl=en"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="hover:opacity-80 transition-opacity"
                    >
                      <svg
                        className="h-5 w-5 lg:h-[1.4rem] lg:w-[1.4rem]"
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
                      href="https://www.behance.net/Bintorobin"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Behance"
                      className="inline-flex items-center gap-1.5 text-[15px] lg:text-[1.02rem] font-bold tracking-tight leading-none hover:opacity-80 transition-opacity"
                    >
                      <span className="text-[20px] lg:text-[1.35rem] font-extrabold">
                        Bē
                      </span>
                      <span>Behance</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
