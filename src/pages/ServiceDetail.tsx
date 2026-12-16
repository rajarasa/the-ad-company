import { useEffect, useRef, useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import {
  GLASS_SERVICES,
  desertBg,
  getServiceBySlug,
  type ServiceWorkItem,
} from '../data/servicesGlass';
import '../styles/services-glass.css';

interface ServiceDetailProps {
  forcedSlug?: string;
}

export default function ServiceDetail({ forcedSlug }: ServiceDetailProps) {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(forcedSlug ?? slug);
  const currentIndex = GLASS_SERVICES.findIndex((s) => s.slug === service.slug);
  const isLastStudioService = currentIndex === GLASS_SERVICES.length - 1;
  const totalServicesCount = GLASS_SERVICES.length + 1; // Includes /services/seo as Service 05
  const nextServiceCard = isLastStudioService
    ? {
        slug: 'seo',
        name: 'SEO',
        fullName: 'SEO Services in Dubai',
        img: GLASS_SERVICES[0].img,
        alt: 'SEO Services in Dubai — Technical audits, keyword research and on-page optimisation by The Ad Company',
      }
    : {
        slug: GLASS_SERVICES[currentIndex + 1].slug,
        name: GLASS_SERVICES[currentIndex + 1].name,
        fullName: GLASS_SERVICES[currentIndex + 1].fullName,
        img: GLASS_SERVICES[currentIndex + 1].img,
        alt: GLASS_SERVICES[currentIndex + 1].heroAlt,
      };

  const [lightboxItem, setLightboxItem] = useState<ServiceWorkItem | null>(
    null
  );
  const swiperRef = useRef<HTMLDivElement>(null);
  const [swiperPaused, setSwiperPaused] = useState(false);
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    dragged: false,
  });

  const baseItems = service.recentWork;
  const isSwiper = baseItems.length > 3;
  const displayItems = isSwiper
    ? [...baseItems, ...baseItems, ...baseItems]
    : baseItems;

  const getCycleMetrics = useCallback(() => {
    const el = swiperRef.current;
    if (!el || !isSwiper) return { step: 0, cycleWidth: 0 };
    const first = el.children[0] as HTMLElement | undefined;
    const second = el.children[1] as HTMLElement | undefined;
    const midStart = el.children[baseItems.length] as HTMLElement | undefined;
    const step =
      first && second ? second.offsetLeft - first.offsetLeft : el.clientWidth / 3;
    const cycleWidth =
      first && midStart
        ? midStart.offsetLeft - first.offsetLeft
        : step * baseItems.length;
    return { step, cycleWidth };
  }, [baseItems.length, isSwiper]);

  const normalizeLoop = useCallback(() => {
    const el = swiperRef.current;
    if (!el || !isSwiper) return;
    const { cycleWidth } = getCycleMetrics();
    if (!cycleWidth) return;

    if (el.scrollLeft < cycleWidth * 0.5) {
      el.scrollLeft += cycleWidth;
    } else if (el.scrollLeft >= cycleWidth * 1.5) {
      el.scrollLeft -= cycleWidth;
    }
  }, [getCycleMetrics, isSwiper]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  // Initialize middle loop position & seamless infinite loop normalization (no wheel hijack)
  useEffect(() => {
    const el = swiperRef.current;
    if (!el || !isSwiper) return;

    const initCenter = () => {
      const { cycleWidth } = getCycleMetrics();
      if (cycleWidth > 0) {
        el.scrollLeft = cycleWidth;
      }
    };

    const rafId = window.requestAnimationFrame(initCenter);

    let scrollTimer: number | undefined;
    const onScroll = () => {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(normalizeLoop, 180);
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', initCenter);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(scrollTimer);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', initCenter);
    };
  }, [service.slug, isSwiper, getCycleMetrics, normalizeLoop]);

  const scrollSwiper = useCallback(
    (direction: 'prev' | 'next') => {
      const el = swiperRef.current;
      if (!el || !isSwiper) return;
      normalizeLoop();
      const { step } = getCycleMetrics();
      if (!step) return;
      el.scrollBy({
        left: direction === 'next' ? step : -step,
        behavior: 'smooth',
      });
    },
    [getCycleMetrics, isSwiper, normalizeLoop]
  );

  // Auto-swipe loop every 3.2s
  useEffect(() => {
    if (!isSwiper || swiperPaused || lightboxItem) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      scrollSwiper('next');
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isSwiper, swiperPaused, lightboxItem, scrollSwiper]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isSwiper || e.pointerType === 'touch') return;
    const el = swiperRef.current;
    if (!el) return;
    setSwiperPaused(true);
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      dragged: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    const el = swiperRef.current;
    if (!st.isDown || !el) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 6) {
      st.dragged = true;
    }
    el.scrollLeft = st.startScrollLeft - dx;
    normalizeLoop();
  };

  const handlePointerUp = () => {
    if (!dragStateRef.current.isDown) return;
    dragStateRef.current.isDown = false;
    setSwiperPaused(false);
    const el = swiperRef.current;
    if (el && isSwiper) {
      const { step } = getCycleMetrics();
      if (step > 0) {
        const snapped = Math.round(el.scrollLeft / step) * step;
        el.scrollTo({ left: snapped, behavior: 'smooth' });
      }
    }
    window.setTimeout(() => {
      dragStateRef.current.dragged = false;
    }, 50);
  };

  return (
    <div className="sg-scope sg-desert-stage min-h-screen w-full overflow-hidden">
      <SeoHead
        title={service.metaTitle}
        description={service.metaDescription}
        path={`/services/${service.slug}`}
      />
      <div
        className="sg-desert-bg"
        style={{ backgroundImage: `url(${desertBg})` }}
        aria-hidden="true"
      />

      <div className="sg-page">
        {/* Top Glass Subpage Nav Pill */}
        <header className="sg-glass sg-nav">
          <Link className="sg-logo" to="/services">
            THE AD CO<b>.</b>
          </Link>

          <nav className="sg-links" aria-label="Services">
            {GLASS_SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                aria-current={svc.slug === service.slug ? 'page' : undefined}
              >
                {svc.name}
              </Link>
            ))}
            <Link to="/services/seo">SEO</Link>
          </nav>

          <div className="sg-r">
            <span className="sg-circ" title="Dubai, UAE">
              AE
            </span>
            <span className="sg-cap">
              Dubai studio
              <br />
              Services 2026
            </span>
          </div>
        </header>

        {/* Mobile Quick Subpage Pills (visible on < 980px where .sg-links hides) */}
        <nav
          className="flex flex-wrap gap-2 lg:hidden"
          aria-label="Service Subpages"
        >
          {GLASS_SERVICES.map((svc) => {
            const isCurrent = svc.slug === service.slug;
            return (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition-colors ${
                  isCurrent
                    ? 'bg-[#F37021] text-white'
                    : 'bg-white/25 text-white border border-white/40 hover:bg-white/40'
                }`}
              >
                {svc.name}
              </Link>
            );
          })}
          <Link
            to="/services/seo"
            className="rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition-colors bg-white/25 text-white border border-white/40 hover:bg-white/40"
          >
            SEO Services
          </Link>
        </nav>

        {/* Main Glass Hero Panel */}
        <section className="sg-glass sg-main">
          <div className="sg-head">
            <div className="sg-mini">
              THE AD CO<b>.</b>
            </div>

            <span className="sg-num" aria-hidden="true">
              <span>{service.num}</span>
            </span>

            <div className="sg-specs sg-cap">
              <div>
                {service.spec.map((line, i) =>
                  line ? (
                    <div key={`${service.slug}-s1-${i}`}>{line}</div>
                  ) : (
                    <div key={`${service.slug}-g1-${i}`} className="sg-gap" />
                  )
                )}
              </div>
              <div className="sg-c2">
                {service.spec2.map((line, i) =>
                  line ? (
                    <div key={`${service.slug}-s2-${i}`}>{line}</div>
                  ) : (
                    <div key={`${service.slug}-g2-${i}`} className="sg-gap" />
                  )
                )}
              </div>
            </div>

            <div className="sg-acts">
              <Link className="sg-pill" to="/#request-quote">
                Get a quote
              </Link>
              <Link
                className="sg-rnd"
                to="/services"
                aria-label="All services"
              >
                <svg viewBox="0 0 24 24">
                  <circle cx="8" cy="8" r="1.4" />
                  <circle cx="16" cy="8" r="1.4" />
                  <circle cx="8" cy="16" r="1.4" />
                  <circle cx="16" cy="16" r="1.4" />
                </svg>
              </Link>
            </div>
          </div>

          <aside className="sg-side">
            <Link
              className="sg-sc"
              to={`/services/${nextServiceCard.slug}`}
              style={{ backgroundImage: `url(${desertBg})` }}
            >
              <span className="sg-t">
                <b>{nextServiceCard.name.toUpperCase()}</b>
                <span className="sg-cap">Next service</span>
              </span>
              <img
                className="sg-full"
                src={nextServiceCard.img}
                alt={nextServiceCard.alt}
                loading="lazy"
                decoding="async"
              />
              <span className="sg-rnd" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="6" />
                  <path d="M20 20l-4.5-4.5M11 8.5v5M8.5 11h5" />
                </svg>
              </span>
            </Link>

            <Link
              className="sg-next"
              to={`/services/${nextServiceCard.slug}`}
            >
              <i>
                <svg viewBox="0 0 24 24">
                  <path d="M20 12a8 8 0 11-2.3-5.6M20 4v5h-5" />
                </svg>
              </i>
              <span className="sg-cap">Next</span>
              <small>
                {currentIndex + 1} / {totalServicesCount}
              </small>
            </Link>
          </aside>

          <div
            className="sg-hero"
            style={{ backgroundImage: `url(${desertBg})` }}
          >
            <div className="sg-t">
              <h1 style={{ margin: 0, font: 'inherit' }}>
                <b>{service.heroTitle}</b>
              </h1>
              <span className="sg-cap">Service {service.num}</span>
            </div>

            <div className="sg-bubble" />

            <img
              className="sg-fig-photo"
              src={service.img}
              alt={service.heroAlt}
              loading="eager"
              fetchPriority="high"
              style={{ objectPosition: service.fp }}
            />

            <span className="sg-orb sg-o1" aria-hidden="true" />
            <span className="sg-orb sg-o2" aria-hidden="true" />
            <span className="sg-orb sg-o3" aria-hidden="true" />
            <span className="sg-orb sg-o4" aria-hidden="true" />

            <div className="sg-chip">
              <span>
                <b>{service.chip[0]}</b>
                <small>{service.chip[1]}</small>
              </span>
              <i />
            </div>

            <div className="sg-acts">
              <a
                className="sg-pill"
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('work')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                See our work
              </a>
              <Link
                className="sg-rnd"
                to="/#request-quote"
                aria-label="Get a quote"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Service Content Sections */}
        {service.sections.map((sec) => {
          const colsClass =
            sec.columns === 2
              ? 'sg-steps sg-steps-2'
              : sec.columns === 3
                ? 'sg-steps sg-steps-3'
                : 'sg-steps';

          return (
            <section key={sec.heading} className="sg-glass sg-panel">
              <h2>{sec.heading}</h2>
              <p className="sg-intro">{sec.intro}</p>

              {sec.steps && sec.steps.length > 0 && (
                <div className={colsClass}>
                  {sec.steps.map((step) => (
                    <div key={`${sec.heading}-${step.title}`} className="sg-step">
                      <span className="sg-n">{step.num}</span>
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {sec.highlights && sec.highlights.length > 0 && (
                <div className="sg-steps sg-steps-3">
                  {sec.highlights.map((item) => (
                    <div key={item.label} className="sg-step">
                      <h3 className="font-bold text-[#161514] text-[0.95rem] mb-1.5">
                        {item.label}
                      </h3>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}

        {/* Selected Work Panel (Infinite 3-Up Horizontal Loop Swiper when > 3 items) */}
        <section className="sg-glass sg-panel" id="work">
          <div className="sg-row">
            <h2>{service.workHeading}</h2>

            <div className="flex items-center gap-3">
              {isSwiper && (
                <div
                  className="sg-swiper-controls"
                  aria-label="Swipe recent work"
                  onMouseEnter={() => setSwiperPaused(true)}
                  onMouseLeave={() => setSwiperPaused(false)}
                >
                  <button
                    type="button"
                    onClick={() => scrollSwiper('prev')}
                    aria-label="Swipe left"
                    className="sg-swiper-btn"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollSwiper('next')}
                    aria-label="Swipe right"
                    className="sg-swiper-btn"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              <Link className="sg-pill sg-dark" to="/#request-quote">
                Start a project
              </Link>
            </div>
          </div>

          <div
            ref={swiperRef}
            className={isSwiper ? 'sg-work-swiper' : 'sg-work'}
            onMouseEnter={() => setSwiperPaused(true)}
            onMouseLeave={() => {
              setSwiperPaused(false);
              handlePointerUp();
            }}
            onTouchStart={() => setSwiperPaused(true)}
            onTouchEnd={() => setSwiperPaused(false)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {displayItems.map((item, idx) => {
              const isClone =
                isSwiper &&
                (idx < baseItems.length || idx >= baseItems.length * 2);

              return (
                <button
                  key={`${service.slug}-work-${idx}`}
                  type="button"
                  tabIndex={isClone ? -1 : undefined}
                  aria-hidden={isClone ? 'true' : undefined}
                  onClick={() => {
                    if (dragStateRef.current.dragged) return;
                    setLightboxItem(item);
                  }}
                  aria-label={
                    isClone
                      ? undefined
                      : item.type === 'video'
                        ? `Play ${item.alt}`
                        : `Zoom ${item.alt}`
                  }
                >
                  {item.type === 'video' ? (
                    <>
                      <video
                        src={item.src}
                        poster={item.poster}
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="metadata"
                      />
                      <span className="sg-video-badge" aria-hidden="true">
                        <Play className="h-3 w-3 fill-white" />
                        Reel
                      </span>
                    </>
                  ) : (
                    <img
                      src={item.src}
                      alt={isClone ? '' : item.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  {isClone ? (
                    <div className="sg-work-title" aria-hidden="true">
                      {item.title}
                    </div>
                  ) : (
                    <h3 className="sg-work-title">{item.title}</h3>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Optional Bottom Quote CTA Panel */}
        {service.ctaSection && (
          <section className="sg-glass sg-panel">
            <div className="sg-row">
              <div>
                <h2>{service.ctaSection.heading}</h2>
                <p className="sg-intro">{service.ctaSection.intro}</p>
              </div>
              <Link className="sg-pill sg-dark shrink-0" to="/#request-quote">
                {service.ctaSection.buttonText}
              </Link>
            </div>
          </section>
        )}

        {/* Bottom Glass Bar */}
        <div className="sg-glass sg-bar">
          <button
            type="button"
            className="sg-thumb"
            onClick={() =>
              setLightboxItem({
                src: service.footerCard.thumb,
                title: service.footerCard.thumbAlt,
                alt: service.footerCard.thumbAlt,
              })
            }
            aria-label={`Zoom ${service.footerCard.thumbAlt}`}
          >
            <img
              src={service.footerCard.thumb}
              alt={service.footerCard.thumbAlt}
              loading="lazy"
              decoding="async"
            />
            <span className="sg-rnd" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="6" />
                <path d="M20 20l-4.5-4.5" />
              </svg>
            </span>
          </button>

          <div className="sg-big">
            {service.footerCard.prefix}
            <span>{service.footerCard.highlight}</span>
            <br />
            {service.footerCard.subtitle}
          </div>

          <div className="sg-cap">
            {service.footerCard.metaLeft[0]}
            <br />
            {service.footerCard.metaLeft[1]}
            <br />
            {service.footerCard.metaLeft[2]}
          </div>

          <div className="sg-cap">
            {service.footerCard.metaRight[0]}
            <br />
            {service.footerCard.metaRight[1]}
          </div>

          <Link
            className="sg-arrow"
            to={`/services/${nextServiceCard.slug}`}
            aria-label={`Next service: ${nextServiceCard.fullName}`}
          >
            <svg viewBox="0 0 32 32">
              <path d="M9 23L23 9M11 9h12v12" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Lightbox Modal (supports both Image and Video) */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Project preview"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Close preview"
            className="fixed top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#161514] shadow-lg hover:bg-[#F37021] hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          {lightboxItem.type === 'video' ? (
            <video
              src={lightboxItem.src}
              poster={lightboxItem.poster}
              controls
              autoPlay
              playsInline
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[94vw] rounded-2xl bg-black shadow-2xl"
            />
          ) : (
            <img
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[94vw] rounded-2xl object-contain shadow-2xl"
            />
          )}
        </div>
      )}
    </div>
  );
}
