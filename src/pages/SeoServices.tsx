import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { GLASS_SERVICES, desertBg } from '../data/servicesGlass';
import service07 from '../assets/service-07.webp';
import '../styles/services-glass.css';

const SEO_SECTIONS = [
  {
    id: undefined,
    heading: 'What Our SEO Service Includes',
    intro:
      'Practical search engine optimisation built around clean code, search intent in the UAE, and measurable organic growth.',
    columns: 3 as const,
    steps: [
      {
        num: '01',
        title: 'Technical SEO Audits',
        desc: 'Full site crawlability, indexing checks, Core Web Vitals speed tuning, canonical structure and structured schema validation.',
      },
      {
        num: '02',
        title: 'Keyword Research and Content Planning',
        desc: 'In-depth research across Dubai and UAE search behaviour to map high-intent keywords to dedicated landing pages.',
      },
      {
        num: '03',
        title: 'On-Page SEO',
        desc: 'Optimised meta titles, meta descriptions, semantic H1–H3 heading hierarchy, internal links, alt text and conversion copy.',
      },
    ],
  },
  {
    id: 'work',
    heading: 'How We Approach Your Website',
    intro:
      'Every engagement starts with a diagnostic audit before prioritising high-impact fixes that move rankings without disrupting your brand.',
    columns: 2 as const,
    steps: [
      {
        num: '01',
        title: 'Website Review',
        desc: 'We inspect your current rankings, technical bottlenecks, page templates and competitor visibility across Google Search.',
      },
      {
        num: '02',
        title: 'SEO Priorities and Action Plan',
        desc: 'You receive a clear prioritised roadmap covering technical repairs, page structure updates and target content milestones.',
      },
    ],
  },
  {
    id: undefined,
    heading: 'How We Measure SEO Performance',
    intro:
      'We focus on metrics tied directly to commercial growth rather than vanity impressions.',
    columns: 3 as const,
    steps: [
      {
        num: '01',
        title: 'Google Search Visibility',
        desc: 'Keyword position tracking across priority Dubai and UAE service terms in Google Search Console.',
      },
      {
        num: '02',
        title: 'Organic Website Traffic',
        desc: 'Qualified non-paid visits arriving on your core commercial pages and service subpages month over month.',
      },
      {
        num: '03',
        title: 'Enquiries From Organic Search',
        desc: 'Contact form submissions, WhatsApp clicks and inbound calls attributed directly to organic search visits.',
      },
    ],
  },
];

export default function SeoServices() {
  const firstService = GLASS_SERVICES[0];

  return (
    <div className="sg-scope sg-desert-stage min-h-screen w-full overflow-hidden">
      <SeoHead
        title="SEO Services in Dubai | The Ad Company"
        description="Grow organic traffic and enquiries with SEO from our Dubai team. Technical audits, keyword research and on-page fixes, with clear monthly reporting."
        path="/services/seo"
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
              <Link key={svc.slug} to={`/services/${svc.slug}`}>
                {svc.name}
              </Link>
            ))}
            <Link to="/services/seo" aria-current="page">
              SEO
            </Link>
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

        {/* Mobile Quick Subpage Pills */}
        <nav
          className="flex flex-wrap gap-2 lg:hidden"
          aria-label="Service Subpages"
        >
          {GLASS_SERVICES.map((svc) => (
            <Link
              key={svc.slug}
              to={`/services/${svc.slug}`}
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition-colors bg-white/25 text-white border border-white/40 hover:bg-white/40"
            >
              {svc.name}
            </Link>
          ))}
          <Link
            to="/services/seo"
            className="rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition-colors bg-[#F37021] text-white"
          >
            SEO Services
          </Link>
        </nav>

        {/* Main Glass Hero Panel (matches 01–04 structure + Next 5/5 loop to Videography) */}
        <section className="sg-glass sg-main">
          <div className="sg-head">
            <div className="sg-mini">
              THE AD CO<b>.</b>
            </div>

            <span className="sg-num" aria-hidden="true">
              <span>05</span>
            </span>

            <div className="sg-specs sg-cap">
              <div>
                <div>SEO Services</div>
                <div>By The Ad Co. studio</div>
                <div>Dubai, UAE</div>
                <div className="sg-gap" />
                <div>Includes</div>
                <div>Technical SEO audits</div>
                <div>Keyword research</div>
                <div>On-page optimisation</div>
              </div>
              <div className="sg-c2">
                <div>Focus:</div>
                <div>Google Search · Maps</div>
                <div>Speed · Structure</div>
                <div className="sg-gap" />
                <div>Delivery:</div>
                <div>Monthly SEO reports</div>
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
              to={`/services/${firstService.slug}`}
              style={{ backgroundImage: `url(${desertBg})` }}
            >
              <span className="sg-t">
                <b>{firstService.name.toUpperCase()}</b>
                <span className="sg-cap">Next service</span>
              </span>
              <img
                className="sg-full"
                src={firstService.img}
                alt={firstService.heroAlt}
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
              to={`/services/${firstService.slug}`}
            >
              <i>
                <svg viewBox="0 0 24 24">
                  <path d="M20 12a8 8 0 11-2.3-5.6M20 4v5h-5" />
                </svg>
              </i>
              <span className="sg-cap">Next</span>
              <small>5 / {GLASS_SERVICES.length + 1}</small>
            </Link>
          </aside>

          <div
            className="sg-hero"
            style={{ backgroundImage: `url(${desertBg})` }}
          >
            <div className="sg-t">
              <h1 style={{ margin: 0, font: 'inherit' }}>
                <b>SEO Services in Dubai</b>
              </h1>
              <span className="sg-cap">Service 05</span>
            </div>

            <div className="sg-bubble" />

            <img
              className="sg-fig-photo"
              src={service07}
              alt="Digital search strategy and SEO analytics showcase in Dubai by The Ad Company"
              loading="eager"
              fetchPriority="high"
              style={{ objectPosition: '50% 35%' }}
            />

            <span className="sg-orb sg-o1" aria-hidden="true" />
            <span className="sg-orb sg-o2" aria-hidden="true" />
            <span className="sg-orb sg-o3" aria-hidden="true" />
            <span className="sg-orb sg-o4" aria-hidden="true" />

            <div className="sg-chip">
              <span>
                <b>Search growth</b>
                <small>Audits · rankings</small>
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

        {/* SEO H2 / H3 Panels */}
        {SEO_SECTIONS.map((sec) => {
          const colsClass =
            sec.columns === 2 ? 'sg-steps sg-steps-2' : 'sg-steps sg-steps-3';
          return (
            <section
              key={sec.heading}
              id={sec.id}
              className="sg-glass sg-panel scroll-mt-24"
            >
              <h2>{sec.heading}</h2>
              <p className="sg-intro">{sec.intro}</p>
              <div className={colsClass}>
                {sec.steps.map((step) => (
                  <div key={step.title} className="sg-step">
                    <span className="sg-n">{step.num}</span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {/* Discuss Your Website CTA Panel */}
        <section className="sg-glass sg-panel">
          <div className="sg-row">
            <div>
              <h2>Discuss Your Website</h2>
              <p className="sg-intro">
                Ready to improve your website structure, fix technical SEO
                issues and rank higher in Dubai? Share your URL and goals with
                our team.
              </p>
            </div>
            <Link className="sg-pill sg-dark shrink-0" to="/#request-quote">
              Request SEO audit
            </Link>
          </div>
        </section>

        {/* Bottom Glass Bar */}
        <div className="sg-glass sg-bar">
          <Link className="sg-thumb" to={`/services/${firstService.slug}`}>
            <img
              src={firstService.footerCard.thumb}
              alt={firstService.footerCard.thumbAlt}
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
            {firstService.footerCard.prefix}
            <span>{firstService.footerCard.highlight}</span>
            <br />
            {firstService.footerCard.subtitle}
          </div>

          <div className="sg-cap">
            {firstService.footerCard.metaLeft[0]}
            <br />
            {firstService.footerCard.metaLeft[1]}
            <br />
            {firstService.footerCard.metaLeft[2]}
          </div>

          <div className="sg-cap">
            {firstService.footerCard.metaRight[0]}
            <br />
            {firstService.footerCard.metaRight[1]}
          </div>

          <Link
            className="sg-arrow"
            to={`/services/${firstService.slug}`}
            aria-label={`Next service: ${firstService.fullName}`}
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
