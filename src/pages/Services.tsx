import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { submitContactForm } from '../utils/contactSubmit';
import '../styles/services-page.css';

import service04 from '../assets/service-04.webp';
import service06 from '../assets/service-06.webp';
import service07 from '../assets/service-07.webp';
import service08 from '../assets/service-08.webp';
import opacEyewear from '../assets/opac-eyewear.webp';
import classicLegends from '../assets/classic-legends.webp';

function ArrowIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M2 10L10 2M4 2h6v6" />
    </svg>
  );
}

interface ServiceCardData {
  title: string;
  tag: string;
  description: string;
  bullets: string[];
  iconPath: React.ReactNode;
}

const SERVICE_CARDS: ServiceCardData[] = [
  {
    title: 'Videography',
    tag: 'Stories that move. Literally.',
    description:
      'Brand films, commercials, Reels and event highlights. We handle the concept, the crew and the cut, so you get one hero film plus ready-to-post edits for every platform.',
    bullets: ['Concept & Script', 'Shoot & Crew', 'Edit, Grade & Subs', 'Reels · TikTok · YouTube'],
    iconPath: (
      <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h10A1.5 1.5 0 0 1 16 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 3 17.5v-11Zm14 3.2 4-2.6v9.8l-4-2.6V9.7Z" />
    ),
  },
  {
    title: 'Photography',
    tag: 'Every frame, on brand.',
    description:
      "Product shots that sell, fashion campaigns that pop and portraits with personality. Studio or location, polished in post until it's scroll-stopping.",
    bullets: ['Product', 'Fashion Campaigns', 'Studio & Location', 'Retouching'],
    iconPath: (
      <path d="M9 4h6l1.5 2H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.5L9 4Zm3 13.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0-2.2a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6Z" />
    ),
  },
  {
    title: 'AI Video Production',
    tag: 'If you can imagine it, we can render it.',
    description:
      'AI video ads, brand characters and whole custom worlds, made in days, not months. Finished with real voiceover and a human edit, so it never feels robotic.',
    bullets: ['AI Video Ads', 'Brand Characters', 'Custom Worlds', 'Voiceover & Edit'],
    iconPath: (
      <path d="M10 2.5l1.9 5.6L17.5 10l-5.6 1.9L10 17.5l-1.9-5.6L2.5 10l5.6-1.9L10 2.5Zm8.5 10.5.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" />
    ),
  },
  {
    title: 'Social Media Marketing',
    tag: 'Less posting. More growing.',
    description:
      'Content calendars, Reels that hook in the first second, a community that talks back, and paid campaigns that turn followers into customers.',
    bullets: ['Content Calendars', 'Reels', 'Community', 'Paid Social'],
    iconPath: (
      <path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 6.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm5 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm5 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z" />
    ),
  },
  {
    title: 'SEO Services',
    tag: 'Be the answer on Google.',
    description:
      'Technical audits, smart keyword strategy and on-page fixes that help Dubai customers find you first. Clear monthly reports, no jargon.',
    bullets: ['Technical Audit', 'Keyword Strategy', 'On-Page', 'Monthly Reports'],
    iconPath: (
      <path d="M10.5 3a7.5 7.5 0 0 1 5.96 12.06l4.74 4.73-1.41 1.42-4.74-4.74A7.5 7.5 0 1 1 10.5 3Zm0 2.5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" />
    ),
  },
];

const WORK_ITEMS = [
  {
    image: opacEyewear,
    alt: 'Opac eyewear campaign',
    badge: 'NEW DROP',
    cat: 'Photography · Campaign',
    title: 'Opac Eyewear',
    desc: 'Visible by choice. Moody, motion-blurred editorial for a limited eyewear drop.',
    full: true,
  },
  {
    image: service04,
    alt: 'Suzuki Grand Vitara campaign visual',
    cat: 'Videography · Automotive',
    title: 'Suzuki Grand Vitara',
    desc: "City-ready hero visuals with Dubai's skyline as the co-star.",
  },
  {
    image: classicLegends,
    alt: 'AI-generated classic muscle car scene',
    cat: 'AI Production',
    title: 'Classic Legends',
    desc: 'Golden-hour desert scene, built entirely with AI.',
  },
  {
    image: service07,
    alt: "Freshey's social media post set",
    cat: 'Social Media',
    title: "Freshey's",
    desc: 'A thumb-stopping feed for ready-to-eat goodness.',
  },
  {
    image: service06,
    alt: 'CBD One credit card campaign banner',
    cat: 'Digital Campaign',
    title: 'CBD One',
    desc: 'Launch banners that make cashback feel like a celebration.',
  },
];

export default function Services() {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    const status = await submitContactForm({
      ...formData,
      source: 'Services Page',
    });

    setSubmitStatus(status);
    if (status.type === 'success') {
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
      });
    }
    setIsSubmitting(false);
  };

  return (
    <div className="svc-page">
      <SeoHead
        title="Creative & Digital Marketing Services in Dubai | The Ad Co."
        description="Creative and digital marketing services in Dubai: video production, product photography, AI video, social media marketing and SEO, all from one team."
        path="/services"
      />

      {/* ================= HERO ================= */}
      <section className="svc-section svc-hero">
        <div className="svc-wrap">
          <p className="svc-hero-badge">
            <span className="svc-dot" />
            Dubai's Scroll-Stopping Creative Studio
          </p>
          <h1 className="svc-title">
            <span className="svc-light">Curiosity,</span>
            <span className="svc-heavy">
              Ign<span className="svc-accent">i</span>ted.
            </span>
          </h1>
          <p className="svc-subtitle">We make brands impossible to scroll past.</p>
          <p className="svc-body">
            Films, photos, AI visuals, social and search, all under one roof in Dubai. Bold ideas,
            sharp execution, zero fluff.
          </p>
          <div className="svc-btns">
            <a href="#services" className="svc-btn svc-btn-solid">
              Get Started <ArrowIcon />
            </a>
            <a href="#connect" className="svc-btn svc-btn-line">
              Let's Talk <ArrowIcon />
            </a>
          </div>

          <figure className="svc-hero-banner">
            <img
              src={service08}
              alt="Yellow Suzuki Jimny in the desert at sunset, shot by The Ad Company"
              loading="eager"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      {/* ================= ABOUT + SERVICES ================= */}
      <section id="services" className="svc-section">
        <div className="svc-wrap">
          <p className="svc-eyebrow">How we can help</p>
          <h2 className="svc-title">
            <span className="svc-light">Agency Services by</span>
            <span className="svc-heavy">
              The <span className="svc-accent">Ad</span> Company
            </span>
          </h2>
          <p className="svc-subtitle">Crafted to stand out. Handpicked. Heart-powered.</p>
          <p className="svc-lead">We don't just design. We create with heart, and it shows.</p>
          <p className="svc-body">
            We're a young, restless creative crew in Dubai. One team for content, AI visuals, social,
            SEO and video, so your brand looks sharp, sounds right and actually gets seen.
          </p>

          <div className="svc-card">
            {SERVICE_CARDS.map((card) => (
              <div key={card.title} className="svc-item">
                <svg className="svc-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {card.iconPath}
                </svg>
                <h3>{card.title}</h3>
                <p className="svc-tag">{card.tag}</p>
                <p>{card.description}</p>
                <ul>
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <a href="#connect" className="svc-quote">
                  Get a quote ↗
                </a>
              </div>
            ))}

            <div className="svc-item svc-cta">
              <p className="svc-eyebrow" style={{ marginBottom: '14px' }}>
                Not sure yet?
              </p>
              <h3>Tell us the goal. We'll build the plan.</h3>
              <p style={{ marginTop: '12px' }}>
                Mix and match services, or let us put together a package that fits your brand and
                budget.
              </p>
              <a href="#connect" className="svc-btn svc-btn-solid">
                Start a Project <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="svc-section" style={{ paddingTop: 0 }}>
        <div className="svc-wrap">
          <p className="svc-eyebrow">How it works</p>
          <h2 className="svc-title">
            <span className="svc-light">From first chat to</span>
            <span className="svc-heavy">
              Final <span className="svc-accent">Cut</span>
            </span>
          </h2>
          <div className="svc-steps">
            <div className="svc-step">
              <b>01</b>
              <h3>Discover</h3>
              <p>We dig into your brand, your audience and what "winning" looks like for you.</p>
            </div>
            <div className="svc-step">
              <b>02</b>
              <h3>Ideate</h3>
              <p>Concepts, scripts and moodboards. The fun part, where the big idea lands.</p>
            </div>
            <div className="svc-step">
              <b>03</b>
              <h3>Create</h3>
              <p>Shoot, design, render, write. Our team brings it to life, on time and on brand.</p>
            </div>
            <div className="svc-step">
              <b>04</b>
              <h3>Launch &amp; Grow</h3>
              <p>We publish, measure and fine-tune, so every campaign works harder than the last.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WORK ================= */}
      <section className="svc-section svc-work">
        <div className="svc-wrap">
          <div className="svc-work-head">
            <div>
              <p className="svc-eyebrow">Selected work</p>
              <h2 className="svc-title">
                <span className="svc-light">Fresh off</span>
                <span className="svc-heavy">
                  The <span className="svc-accent">Studio</span>
                </span>
              </h2>
            </div>
            <Link to="/#workfolio" className="svc-btn svc-btn-line">
              See All Work <ArrowIcon />
            </Link>
          </div>

          <div className="svc-grid">
            {WORK_ITEMS.map((item) => (
              <Link
                key={item.title}
                to="/#workfolio"
                className={`svc-tile ${item.full ? 'svc-full' : ''}`}
              >
                <span className="svc-ph">
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                  {item.badge && <span className="svc-badge">{item.badge}</span>}
                </span>
                <div className="svc-cap">
                  <span className="svc-cat">{item.cat}</span>
                  <h4>{item.title}</h4>
                  <span className="svc-d">{item.desc}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="connect" className="svc-section">
        <div className="svc-wrap svc-contact-grid">
          <div>
            <p className="svc-eyebrow">Let's talk</p>
            <h2 className="svc-title">
              <span className="svc-light">Got an idea?</span>
              <span className="svc-heavy">
                Let's Make It <span className="svc-accent">Loud.</span>
              </span>
            </h2>
            <p className="svc-body">
              Tell us what you're building. We'll come back with ideas, not a sales pitch.
            </p>

            <div className="svc-info">
              <div>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7Zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />
                </svg>
                <span>
                  <strong>Studio</strong>Dubai South, Dubai, UAE
                </span>
              </div>
              <div>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4 7.3V17h16V7.3l-8 4.9Z" />
                </svg>
                <span>
                  <strong>Email</strong>
                  <a href="mailto:info@theadcompany.ae">info@theadcompany.ae</a>
                </span>
              </div>
              <div>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1l-2.2 2.23Z" />
                </svg>
                <span>
                  <strong>Call</strong>
                  <a href="tel:+971545338060">+971 54 533 8060</a>
                </span>
              </div>
              <div>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z" />
                </svg>
                <span>
                  <strong>WhatsApp</strong>
                  <a href="https://wa.me/971545332771" target="_blank" rel="noreferrer">
                    +971 54 533 2771
                  </a>
                </span>
              </div>
            </div>
          </div>

          <form className="svc-form" onSubmit={handleSubmit}>
            {/* Honeypot anti-spam trap */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="svc-website">Website</label>
              <input
                id="svc-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </div>

            <label>
              Your Name
              <input
                type="text"
                name="name"
                placeholder="What should we call you?"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                name="email"
                placeholder="you@brand.com"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </label>

            <label>
              Subject
              <input
                type="text"
                name="subject"
                placeholder="Brand film, social, SEO…"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </label>

            <label>
              Project Details
              <textarea
                name="details"
                placeholder="Tell us the goal, timeline and budget range."
                required
                minLength={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </label>

            <button type="submit" className="svc-btn svc-btn-solid" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send It'} <ArrowIcon />
            </button>

            {submitStatus?.type === 'success' && (
              <div className="svc-status is-success" role="status">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{submitStatus.text}</span>
              </div>
            )}

            {submitStatus?.type === 'error' && (
              <div className="svc-status is-error" role="alert">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{submitStatus.text}</span>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
