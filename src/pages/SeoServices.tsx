import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { GLASS_SERVICES, desertBg, pSeoAgency } from '../data/servicesGlass';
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
  const seoInfo = GLASS_SERVICES.find((s) => s.slug === 'seo') ?? GLASS_SERVICES[4];

  return (
    <div className="sg-scope sg-desert-stage min-h-screen w-full overflow-hidden">
      <SeoHead
        title="SEO Agency in Dubai | SEO Services | The Ad Company"
        description="SEO agency in Dubai offering technical audits, keyword research and on-page SEO to grow your Google rankings, organic traffic and enquiries across the UAE."
        path="/services/seo"
      />

      <div
        className="sg-desert-bg"
        style={{ backgroundImage: `url(${desertBg})` }}
        aria-hidden="true"
      />

      <div className="sg-page">
        {/* Top Glass Subpage Nav Pill (main menu per 1.2 & 2.1; logo only in Navbar per 1.4) */}
        <header className="sg-glass sg-nav">
          <nav className="sg-links" aria-label="Main Menu">
            <Link to="/">Home</Link>
            <Link to="/#workfolio">Work</Link>
            <Link to="/services" aria-current="page">
              Services
            </Link>
            <Link to="/agency">About Us</Link>
            <Link to="/#request-quote">Connect</Link>
          </nav>

          <div className="sg-r">
            <span className="sg-cap">Dubai Studio</span>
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
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition-colors ${
                svc.slug === 'seo'
                  ? 'bg-[#F37021] text-white'
                  : 'bg-white/25 text-white border border-white/40 hover:bg-white/40'
              }`}
            >
              {svc.name}
            </Link>
          ))}
        </nav>

        {/* Main Glass Hero Panel */}
        <section className="sg-glass sg-main">
          <div className="sg-head">
            <span className="sg-num" aria-hidden="true">
              <span>05</span>
            </span>

            <div className="sg-specs">
              <div>
                <div className="sg-specs-title">{seoInfo.infoTitle}</div>
                {seoInfo.infoLeft.map((row) => (
                  <div key={row.label} className="sg-specs-row">
                    <strong>{row.label}:</strong> {row.value}
                  </div>
                ))}
              </div>
              <div className="sg-c2">
                {seoInfo.infoRight.map((row) => (
                  <div key={row.label} className="sg-specs-row">
                    <strong>{row.label}:</strong> {row.value}
                  </div>
                ))}
              </div>
            </div>

            <div className="sg-acts">
              <Link className="sg-pill" to="/#request-quote">
                Get a quote
              </Link>
              <Link
                className="sg-rnd"
                to="/services"
                aria-label="Menu"
                title="Menu"
              >
                <Menu className="h-4 w-4" />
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
                <span className="sg-cap block mb-1">Next service →</span>
                <b>{firstService.name.toUpperCase()}</b>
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
                  <path d="M5 12h14M13 6l6 6-6 6" />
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
              <small>5 / {GLASS_SERVICES.length}</small>
            </Link>
          </aside>

          <div
            className="sg-hero"
            style={{ backgroundImage: `url(${desertBg})` }}
          >
            <div className="sg-t">
              <h1 style={{ margin: 0, font: 'inherit' }}>
                <b>SEO Agency in Dubai</b>
              </h1>
            </div>

            <div className="sg-bubble" />

            <img
              className="sg-fig-photo"
              src={pSeoAgency}
              alt="SEO analytics and Google rankings report by The Ad Company Dubai"
              loading="eager"
              fetchPriority="high"
              style={{ objectPosition: '50% 50%' }}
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

        {/* SEO Practical Explainer Section (3.3) */}
        <section className="sg-glass sg-panel">
          <h2>How SEO Helps Your Business</h2>
          <p className="sg-intro">
            Say you run a café in Jumeirah. When someone nearby searches
            ‘breakfast spots in Jumeirah’, you want to be on the first page.
            Here’s how we get you there:
          </p>
          <div className="sg-steps sg-steps-3">
            <div className="sg-step">
              <span className="sg-n">01</span>
              <h3>Technical audit</h3>
              <p>We fix what stops Google reading your site.</p>
            </div>
            <div className="sg-step">
              <span className="sg-n">02</span>
              <h3>Keyword strategy</h3>
              <p>We find the searches your customers actually type.</p>
            </div>
            <div className="sg-step">
              <span className="sg-n">03</span>
              <h3>On-page optimisation</h3>
              <p>We shape your pages to answer those searches.</p>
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
