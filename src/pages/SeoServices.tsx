import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { GLASS_SERVICES, desertBg } from '../data/servicesGlass';
import '../styles/services-glass.css';

const SEO_SECTIONS = [
  {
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
  return (
    <div className="sg-scope sg-desert-stage min-h-screen w-full overflow-hidden">
      <SeoHead
        title="SEO Services in Dubai | The Ad Company"
        description="Technical SEO audits, keyword research, on-page optimisation and performance reporting in Dubai. Grow your Google Search visibility, organic traffic and enquiries."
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

        {/* Hero Glass Panel */}
        <section className="sg-glass sg-panel">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="sg-cap mb-2 text-[#161514]/70">
                THE AD CO. · DUBAI, UAE · SERVICE 05
              </p>
              <h1
                style={{
                  fontFamily: "'Antonio', sans-serif",
                  fontWeight: 700,
                  fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)',
                  lineHeight: 0.98,
                  textTransform: 'uppercase',
                  color: 'var(--ink)',
                  margin: 0,
                }}
              >
                SEO Services in Dubai
              </h1>
              <p className="sg-intro">
                Search engine optimisation engineered for brands that want
                qualified traffic, higher Google Search rankings across the
                UAE, and consistent organic enquiries.
              </p>
            </div>

            <div className="sg-acts shrink-0">
              <Link className="sg-pill sg-dark" to="/#request-quote">
                Discuss your website
              </Link>
              <Link className="sg-pill" to="/services">
                All services
              </Link>
            </div>
          </div>
        </section>

        {/* SEO H2 / H3 Panels */}
        {SEO_SECTIONS.map((sec) => {
          const colsClass =
            sec.columns === 2 ? 'sg-steps sg-steps-2' : 'sg-steps sg-steps-3';
          return (
            <section key={sec.heading} className="sg-glass sg-panel">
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
      </div>
    </div>
  );
}
