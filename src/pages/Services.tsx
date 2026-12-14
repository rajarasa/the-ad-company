import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import SeoHead from '../components/SeoHead';
import { GLASS_SERVICES } from '../data/servicesGlass';
import paperGrainBg from '../assets/paper-grain-bg.webp';
import logoDark from '../assets/logo-dark.webp';
import service04 from '../assets/service-04.webp';
import service05 from '../assets/service-05.webp';
import service06 from '../assets/service-06.webp';
import service07 from '../assets/service-07.webp';
import service08 from '../assets/service-08.webp';

export default function Services() {
  return (
    <div className="paper-grain-section w-full overflow-hidden">
      <SeoHead
        title="Creative Production & Social Media Services in Dubai | The Ad Company"
        description="Explore four ways to work with our Dubai team. Compare video production, commercial photography, AI video creation and monthly social media management."
        path="/services"
      />

      {/* Subtle monochrome grain paper overlay matching Service Page PSD */}
      <div
        className="paper-grain-overlay"
        style={{ backgroundImage: `url(${paperGrainBg})` }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[960px] lg:max-w-[54rem] px-6 sm:px-10 lg:px-0 pt-12 sm:pt-20 lg:pt-[5.5rem]">
        {/* ================= TOP EDITORIAL HEADER ================= */}
        <header>
          <Reveal>
            <p className="leading-[1.12] tracking-tight text-[#606060]">
              <span className="block text-[26px] sm:text-[38px] lg:text-[3rem] font-normal">
                Agency Services by
              </span>
              <span className="block text-[30px] sm:text-[46px] lg:text-[3.65rem] font-display font-extrabold">
                The <span className="text-[#F37021]">Ad</span> Company
              </span>
            </p>

            <h1 className="mt-4 lg:mt-[1rem] text-[20px] sm:text-[26px] lg:text-[1.75rem] font-bold tracking-tight text-[#222222]">
              Creative Agency Services in Dubai
            </h1>

            <p className="mt-6 sm:mt-8 lg:mt-[2rem] text-[15.5px] sm:text-[17px] lg:text-[1.15rem] font-semibold text-[#111111] leading-snug">
              We don’t just design we create with heart to connect with your
              audience.
            </p>

            <p className="mt-4 sm:mt-5 lg:mt-[1.4rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              At <strong className="font-semibold">The Ad Company</strong>, we
              deliver clear, effective solutions that stand out and connect with
              your audience. Our work is thoughtful, distinctive, and designed
              to make an impact.
            </p>

            <p className="mt-4 lg:mt-[1.15rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              Explore our world and see what your brand can become.
            </p>

            {/* Quick Clickable Links to Dedicated Service Pages */}
            <div className="mt-6 lg:mt-[1.75rem] flex flex-wrap items-center gap-2.5 lg:gap-[0.65rem]">
              {GLASS_SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#222222]/15 bg-white/80 px-4 py-1.5 lg:px-[1rem] lg:py-[0.4rem] text-[13px] lg:text-[0.84rem] font-medium text-[#222222] hover:border-[#F37021] hover:bg-[#F37021] hover:text-white transition-colors"
                >
                  <span>{svc.fullName}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 lg:h-[0.88rem] lg:w-[0.88rem]" />
                </Link>
              ))}
              <Link
                to="/services/seo"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#222222]/15 bg-white/80 px-4 py-1.5 lg:px-[1rem] lg:py-[0.4rem] text-[13px] lg:text-[0.84rem] font-medium text-[#222222] hover:border-[#F37021] hover:bg-[#F37021] hover:text-white transition-colors"
              >
                <span>SEO Services</span>
                <ArrowUpRight className="h-3.5 w-3.5 lg:h-[0.88rem] lg:w-[0.88rem]" />
              </Link>
            </div>
          </Reveal>

          {/* Hero Showcase: Suzuki in Dubai Cityscape */}
          <Reveal
            delay={100}
            className="mt-9 sm:mt-12 lg:mt-[3rem] overflow-hidden"
          >
            <img
              src={service04}
              alt="Suzuki automotive campaign in Dubai cityscape"
              loading="lazy"
              decoding="async"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </Reveal>
        </header>

        {/* ================= 1. SOCIAL MEDIA MARKETING ================= */}
        <section className="mt-12 sm:mt-16 lg:mt-[4.25rem]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
                Social Media Marketing
              </h2>
              <Link
                to="/services/social-media-management"
                className="inline-flex items-center gap-1 text-[13px] lg:text-[0.85rem] font-semibold text-[#F37021] hover:underline"
              >
                <span>Explore Social Media Marketing</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-3 lg:mt-[0.8rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              Digital is where brands build connections, spark conversations,
              and engage with their tribe. From monthly calendars to paid
              social campaigns across Instagram, TikTok, LinkedIn, and Facebook,
              we manage every channel so your brand stays consistent and
              memorable.
            </p>

            <div className="mt-7 sm:mt-9 lg:mt-[2.25rem] grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-[1.75rem]">
              <div>
                <h3 className="text-[18px] sm:text-[20px] lg:text-[1.25rem] font-bold text-[#F37021]">
                  Content Strategy and Planning
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[1rem] font-light leading-relaxed text-[#111111]">
                  Channel audits, competitor research, monthly content
                  calendars, and campaign hooks tailored to your audience in the
                  UAE.
                </p>
              </div>
              <div>
                <h3 className="text-[18px] sm:text-[20px] lg:text-[1.25rem] font-bold text-[#F37021]">
                  Content Creation and Community Management
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[1rem] font-light leading-relaxed text-[#111111]">
                  Reels, carousels, stories, copywriting, scheduled publishing,
                  reply handling, and clear monthly performance reports.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={100}
            className="mt-8 sm:mt-10 lg:mt-[2.6rem] overflow-hidden"
          >
            <img
              src={service07}
              alt="Social media and mobile digital grid showcase"
              loading="lazy"
              decoding="async"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </Reveal>
        </section>

        {/* ================= 2. VIDEO PRODUCTION ================= */}
        <section className="mt-14 sm:mt-20 lg:mt-[4.75rem]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
                Video Production
              </h2>
              <Link
                to="/services/videography"
                className="inline-flex items-center gap-1 text-[13px] lg:text-[0.85rem] font-semibold text-[#F37021] hover:underline"
              >
                <span>Explore Video Production</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-3 lg:mt-[0.8rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              The true magic of film happens behind the scenes where ideas are
              molded, stories are brought to life, and every frame tells a
              deeper tale. From dynamic commercials to corporate films and
              Reels, our Dubai crew handles scripting, filming, colour grading,
              and sound.
            </p>

            <div className="mt-7 sm:mt-9 lg:mt-[2.25rem] grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-[1.75rem]">
              <div>
                <h3 className="text-[18px] sm:text-[20px] lg:text-[1.25rem] font-bold text-[#F37021]">
                  Brand Films and Campaign Videos
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[1rem] font-light leading-relaxed text-[#111111]">
                  Hero commercials, automotive and product films, corporate
                  stories, and campaign cut-downs built for web and broadcast.
                </p>
              </div>
              <div>
                <h3 className="text-[18px] sm:text-[20px] lg:text-[1.25rem] font-bold text-[#F37021]">
                  Reels and Event Coverage
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[1rem] font-light leading-relaxed text-[#111111]">
                  Fast-turnaround Instagram Reels, TikTok edits, launch
                  highlights, and full multi-cam event filming across the UAE.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={100}
            className="mt-8 sm:mt-10 lg:mt-[2.6rem] overflow-hidden"
          >
            <img
              src={service08}
              alt="Suzuki Jimny desert sunset film showcase"
              loading="lazy"
              decoding="async"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </Reveal>
        </section>

        {/* ================= 3. SEO SERVICES ================= */}
        <section className="mt-14 sm:mt-20 lg:mt-[4.75rem]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
                SEO Services
              </h2>
              <Link
                to="/services/seo"
                className="inline-flex items-center gap-1 text-[13px] lg:text-[0.85rem] font-semibold text-[#F37021] hover:underline"
              >
                <span>Explore SEO Services</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-3 lg:mt-[0.8rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              Search Engine Optimisation built to turn your website into a
              reliable source of qualified leads. We strengthen technical
              foundations, align content with real Dubai and UAE search intent,
              and track measurable growth in visibility and enquiries.
            </p>

            <div className="mt-7 sm:mt-9 lg:mt-[2.25rem] grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-[1.5rem]">
              <div>
                <h3 className="text-[18px] sm:text-[19px] lg:text-[1.2rem] font-bold text-[#F37021]">
                  Technical SEO Audits
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[0.98rem] font-light leading-relaxed text-[#111111]">
                  Crawlability, Core Web Vitals, indexing, canonical structure,
                  and schema fixes for faster rankings.
                </p>
              </div>
              <div>
                <h3 className="text-[18px] sm:text-[19px] lg:text-[1.2rem] font-bold text-[#F37021]">
                  Keyword Research and Content Planning
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[0.98rem] font-light leading-relaxed text-[#111111]">
                  High-intent search terms and landing page topics mapped to the
                  services your buyers actively search for.
                </p>
              </div>
              <div>
                <h3 className="text-[18px] sm:text-[19px] lg:text-[1.2rem] font-bold text-[#F37021]">
                  On-Page SEO
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[0.98rem] font-light leading-relaxed text-[#111111]">
                  Meta titles, descriptions, clean heading hierarchy, internal
                  linking, and image optimisation across every page.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================= 4. COMMERCIAL PHOTOGRAPHY ================= */}
        <section className="mt-14 sm:mt-20 lg:mt-[4.75rem]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
                Commercial Photography
              </h2>
              <Link
                to="/services/photography"
                className="inline-flex items-center gap-1 text-[13px] lg:text-[0.85rem] font-semibold text-[#F37021] hover:underline"
              >
                <span>Explore Commercial Photography</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-3 lg:mt-[0.8rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              Studio and location photography lit, art-directed, and retouched
              with care. We combine strong creative direction with packaging,
              retail, and campaign design so every visual performs across
              digital ads, social feeds, and print billboards.
            </p>

            <div className="mt-7 sm:mt-9 lg:mt-[2.25rem] grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-[1.75rem]">
              <div>
                <h3 className="text-[18px] sm:text-[20px] lg:text-[1.25rem] font-bold text-[#F37021]">
                  Product and Campaign Photography
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[1rem] font-light leading-relaxed text-[#111111]">
                  Studio tabletop shoots, packaging key visuals, retail hero
                  shots, and multi-channel brand campaigns.
                </p>
              </div>
              <div>
                <h3 className="text-[18px] sm:text-[20px] lg:text-[1.25rem] font-bold text-[#F37021]">
                  Portrait and Fashion Photography
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[1rem] font-light leading-relaxed text-[#111111]">
                  Editorial fashion looks, executive portraits, styling,
                  retouching, and colour-graded deliverables in every format.
                </p>
              </div>
            </div>

            <p className="mt-6 lg:mt-[1.5rem] text-[14.5px] sm:text-[16px] lg:text-[1.06rem] font-light leading-relaxed text-[#333333]">
              Art Direction / Packaging Design / Brand Campaigns / Digital
              Retouching / Key Visuals / Event &amp; Retail Design
            </p>
          </Reveal>

          <Reveal
            delay={100}
            className="mt-8 sm:mt-10 lg:mt-[2.6rem] overflow-hidden"
          >
            <img
              src={service06}
              alt="CBD One Visa creative campaign banner"
              loading="lazy"
              decoding="async"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </Reveal>
        </section>

        {/* ================= 5. AI VIDEO PRODUCTION ================= */}
        <section className="mt-14 sm:mt-20 lg:mt-[4.75rem]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
                AI Video Production
              </h2>
              <Link
                to="/services/ai-video-creation"
                className="inline-flex items-center gap-1 text-[13px] lg:text-[0.85rem] font-semibold text-[#F37021] hover:underline"
              >
                <span>Explore AI Video Production</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-3 lg:mt-[0.8rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              Turn ambitious ideas that would be too complex or expensive to
              film conventionally into polished AI video campaigns. Our team
              handles concept, visual consistency, generation, voiceover, sound
              design, and final finishing.
            </p>

            <div className="mt-7 sm:mt-9 lg:mt-[2.25rem] grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-[1.75rem]">
              <div>
                <h3 className="text-[18px] sm:text-[20px] lg:text-[1.25rem] font-bold text-[#F37021]">
                  AI Video Ads
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[1rem] font-light leading-relaxed text-[#111111]">
                  Scroll-stopping product and brand video ads engineered for
                  high-impact launches, social feeds, and campaign testing.
                </p>
              </div>
              <div>
                <h3 className="text-[18px] sm:text-[20px] lg:text-[1.25rem] font-bold text-[#F37021]">
                  Character and Scene Development
                </h3>
                <p className="mt-2 text-[14.5px] lg:text-[1rem] font-light leading-relaxed text-[#111111]">
                  Bespoke brand characters, surreal worlds, moodboarded key
                  frames, and cohesive visual storytelling from start to finish.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={100}
            className="mt-8 sm:mt-10 lg:mt-[2.6rem] overflow-hidden"
          >
            <img
              src={service05}
              alt="The Ad Company packaging and campaign design showcase"
              loading="lazy"
              decoding="async"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </Reveal>
        </section>

        {/* ================= BOTTOM CENTERED LOGO ================= */}
        <section className="py-14 sm:py-24 lg:py-[6.5rem] flex items-center justify-center">
          <Reveal>
            <img
              src={logoDark}
              alt="THE AD COMPANY.ae"
              loading="lazy"
              decoding="async"
              className="h-10 sm:h-12 lg:h-[3.6rem] w-auto object-contain"
            />
          </Reveal>
        </section>
      </div>
    </div>
  );
}
