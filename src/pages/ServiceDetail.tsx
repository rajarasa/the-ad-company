import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { X } from 'lucide-react';
import {
  GLASS_SERVICES,
  desertBg,
  getServiceBySlug,
} from '../data/servicesGlass';
import '../styles/services-glass.css';

interface ServiceDetailProps {
  forcedSlug?: string;
}

export default function ServiceDetail({ forcedSlug }: ServiceDetailProps) {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(forcedSlug ?? slug);
  const currentIndex = GLASS_SERVICES.findIndex((s) => s.slug === service.slug);
  const nextService =
    GLASS_SERVICES[(currentIndex + 1) % GLASS_SERVICES.length];

  const [lightboxImg, setLightboxImg] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    document.title = service.metaTitle;
    return () => {
      document.title =
        'The Ad Company (theadcompany) | Creative Agency in Dubai';
    };
  }, [service.metaTitle]);

  useEffect(() => {
    if (!lightboxImg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImg]);

  return (
    <div className="sg-scope sg-desert-stage min-h-screen w-full overflow-x-clip">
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
                to="/#services"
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
              to={`/services/${nextService.slug}`}
              style={{ backgroundImage: `url(${desertBg})` }}
            >
              <span className="sg-t">
                <b>{nextService.name.toUpperCase()}</b>
                <span className="sg-cap">Next service</span>
              </span>
              <img
                className="sg-full"
                src={nextService.img}
                alt={nextService.fullName}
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

            <Link className="sg-next" to={`/services/${nextService.slug}`}>
              <i>
                <svg viewBox="0 0 24 24">
                  <path d="M20 12a8 8 0 11-2.3-5.6M20 4v5h-5" />
                </svg>
              </i>
              <span className="sg-cap">Next</span>
              <small>
                {currentIndex + 1} / {GLASS_SERVICES.length}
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
              alt={`${service.fullName} by THE AD COMPANY.`}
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

        {/* Process Steps Panel */}
        <section className="sg-glass sg-panel">
          <h2>{service.panelHeading}</h2>
          <p className="sg-intro">{service.panelIntro}</p>
          <div className="sg-steps">
            {service.steps.map((step) => (
              <div key={step.num} className="sg-step">
                <span className="sg-n">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Work Panel */}
        <section className="sg-glass sg-panel" id="work">
          <div className="sg-row">
            <h2>Recent work</h2>
            <Link className="sg-pill sg-dark" to="/#request-quote">
              Start a project
            </Link>
          </div>

          <div className="sg-work">
            {service.recentWork.map((item, idx) => (
              <button
                key={`${service.slug}-work-${idx}`}
                type="button"
                onClick={() => setLightboxImg(item)}
                aria-label={`Zoom ${item.alt}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </section>

        {/* Bottom Glass Bar */}
        <div className="sg-glass sg-bar">
          <button
            type="button"
            className="sg-thumb"
            onClick={() =>
              setLightboxImg({
                src: service.footerCard.thumb,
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
            to={`/services/${nextService.slug}`}
            aria-label={`Next service: ${nextService.fullName}`}
          >
            <svg viewBox="0 0 32 32">
              <path d="M9 23L23 9M11 9h12v12" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxImg(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Project preview"
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            aria-label="Close preview"
            className="fixed top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#161514] shadow-lg hover:bg-[#F37021] hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxImg.src}
            alt={lightboxImg.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[94vw] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
