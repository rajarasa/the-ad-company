import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  GLASS_SERVICES,
  desertBg,
  socialEpPerformance,
} from '../data/servicesGlass';
import '../styles/services-glass.css';

const ROTATE_MS = 7000;

interface ServicesGlassShowcaseProps {
  onQuoteClick?: () => void;
}

export default function ServicesGlassShowcase({
  onQuoteClick,
}: ServicesGlassShowcaseProps) {
  const [cur, setCur] = useState(0);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const t0Ref = useRef<number | null>(null);
  const swapTimerRef = useRef<number | null>(null);

  const selectService = useCallback(
    (nextIndex: number, immediate = false) => {
      const target = (nextIndex + GLASS_SERVICES.length) % GLASS_SERVICES.length;
      t0Ref.current = null;
      setProgress(0);

      if (immediate) {
        setCur(target);
        setFading(false);
        return;
      }

      if (swapTimerRef.current) {
        window.clearTimeout(swapTimerRef.current);
      }
      setFading(true);
      swapTimerRef.current = window.setTimeout(() => {
        setCur(target);
        setFading(false);
      }, 280);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) {
        window.clearTimeout(swapTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (
      paused ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }

    let rafId = 0;
    const step = (now: number) => {
      if (t0Ref.current === null) t0Ref.current = now;
      const elapsed = now - t0Ref.current;
      const pct = Math.min(elapsed / ROTATE_MS, 1);
      setProgress(pct * 100);
      if (pct >= 1) {
        t0Ref.current = now;
        selectService(cur + 1);
      }
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(rafId);
  }, [cur, paused, selectService]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      selectService(cur + 1);
    } else if (e.key === 'ArrowLeft') {
      selectService(cur - 1);
    }
  };

  const active = GLASS_SERVICES[cur];
  const next = GLASS_SERVICES[(cur + 1) % GLASS_SERVICES.length];

  return (
    <div
      className="sg-scope sg-embedded sg-desert-stage rounded-[24px] lg:rounded-[2.125rem] overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.5)]"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Our Services Studio Showcase"
    >
      <div
        className="sg-desert-bg"
        style={{ backgroundImage: `url(${desertBg})` }}
        aria-hidden="true"
      />

      <div className="sg-page">
        {/* Top Glass Nav Pill */}
        <header className="sg-glass sg-nav">
          <Link className="sg-logo" to="/services">
            THE AD CO<b>.</b>
          </Link>

          <nav className="sg-links" aria-label="Studio Services">
            {GLASS_SERVICES.map((svc, idx) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                aria-current={idx === cur ? 'page' : undefined}
              >
                {svc.name}
              </Link>
            ))}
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

        {/* Main Glass Panel */}
        <div
          className="sg-glass sg-main"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            t0Ref.current = null;
            setPaused(false);
          }}
        >
          <div className="sg-head">
            <div className="sg-mini">
              THE AD CO<b>.</b>
            </div>

            <span className="sg-num" aria-hidden="true">
              <span>{active.num}</span>
            </span>

            <div className={`sg-specs sg-cap sg-fade ${fading ? 'sg-out' : ''}`}>
              <div>
                {active.spec.map((line, i) =>
                  line ? (
                    <div key={`${active.slug}-s1-${i}`}>{line}</div>
                  ) : (
                    <div key={`${active.slug}-g1-${i}`} className="sg-gap" />
                  )
                )}
              </div>
              <div className="sg-c2">
                {active.spec2.map((line, i) =>
                  line ? (
                    <div key={`${active.slug}-s2-${i}`}>{line}</div>
                  ) : (
                    <div key={`${active.slug}-g2-${i}`} className="sg-gap" />
                  )
                )}
              </div>
            </div>

            <div className="sg-acts">
              {onQuoteClick ? (
                <button
                  type="button"
                  onClick={onQuoteClick}
                  className="sg-pill"
                >
                  Get a quote
                </button>
              ) : (
                <Link className="sg-pill" to="/#request-quote">
                  Get a quote
                </Link>
              )}

              <Link
                className="sg-rnd"
                to={`/services/${active.slug}`}
                aria-label={`Open ${active.fullName} page`}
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

          {/* Left Next Service Side Card */}
          <aside className="sg-side">
            <Link
              className="sg-sc"
              to={`/services/${next.slug}`}
              style={{ backgroundImage: `url(${desertBg})` }}
            >
              <span className="sg-t">
                <b>{next.name.toUpperCase()}</b>
                <span className="sg-cap">Next service</span>
              </span>
              <img
                className="sg-full"
                src={next.img}
                alt={next.fullName}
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

            <button
              type="button"
              className="sg-next"
              onClick={() => selectService(cur + 1)}
            >
              <i>
                <svg viewBox="0 0 24 24">
                  <path d="M20 12a8 8 0 11-2.3-5.6M20 4v5h-5" />
                </svg>
              </i>
              <span className="sg-cap">Next</span>
              <small>
                {cur + 1} / {GLASS_SERVICES.length}
              </small>
            </button>
          </aside>

          {/* Hero Bubble Card */}
          <section
            className="sg-hero"
            aria-live="polite"
            style={{ backgroundImage: `url(${desertBg})` }}
          >
            <div className="sg-t">
              <h3 className="sr-only">Our Services</h3>
              <b className={`sg-fade ${fading ? 'sg-out' : ''}`}>
                {active.name.toUpperCase()}
              </b>
              <span className={`sg-cap sg-fade ${fading ? 'sg-out' : ''}`}>
                Service {active.num}
              </span>
            </div>

            <div className="sg-prog" aria-hidden="true">
              <i style={{ width: `${progress}%` }} />
            </div>

            <div className="sg-bubble" />

            <img
              className={`sg-fig-photo ${fading ? 'sg-out' : ''}`}
              src={active.img}
              alt={`${active.fullName} by THE AD COMPANY.`}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: active.fp }}
            />

            <span className="sg-orb sg-o1" aria-hidden="true" />
            <span className="sg-orb sg-o2" aria-hidden="true" />
            <span className="sg-orb sg-o3" aria-hidden="true" />
            <span className="sg-orb sg-o4" aria-hidden="true" />

            <div className={`sg-chip sg-fade ${fading ? 'sg-out' : ''}`}>
              <span>
                <b>{active.chip[0]}</b>
                <small>{active.chip[1]}</small>
              </span>
              <i />
            </div>

            <div className="sg-acts">
              <Link className="sg-pill" to={`/services/${active.slug}`}>
                View service
              </Link>
              {onQuoteClick ? (
                <button
                  type="button"
                  onClick={onQuoteClick}
                  className="sg-rnd"
                  aria-label="Get a quote"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              ) : (
                <Link
                  className="sg-rnd"
                  to="/#request-quote"
                  aria-label="Get a quote"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </Link>
              )}
            </div>
          </section>
        </div>

        {/* Bottom Glass Bar */}
        <div className="sg-glass sg-bar">
          <Link className="sg-thumb" to="/services/social-media-management">
            <img
              src={socialEpPerformance}
              alt="EP Packaging social media campaign"
              loading="lazy"
              decoding="async"
            />
            <span className="sg-rnd" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="6" />
                <path d="M20 20l-4.5-4.5" />
              </svg>
            </span>
          </Link>

          <div className="sg-big">
            NEW · <span>EP</span>
            <br />
            SOCIAL SET ↗
          </div>

          <div className="sg-cap">
            Latest work
            <br />
            by The Ad Co.
            <br />
            2026
          </div>

          <div className="sg-cap">
            Packaging
            <br />
            campaign series
          </div>

          <Link
            className="sg-arrow"
            to="/services/social-media-management"
            aria-label="See social media work"
          >
            <svg viewBox="0 0 32 32">
              <path d="M9 23L23 9M11 9h12v12" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
