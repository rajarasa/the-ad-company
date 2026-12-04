import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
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
            <h1 className="leading-[1.12] tracking-tight text-[#606060]">
              <span className="block text-[30px] sm:text-[46px] lg:text-[3.65rem] font-normal">
                Agency Services by
              </span>
              <span className="block text-[30px] sm:text-[46px] lg:text-[3.65rem] font-display font-extrabold">
                The <span className="text-[#F37021]">Ad</span> Company
              </span>
            </h1>

            <p className="mt-7 sm:mt-10 lg:mt-[2.5rem] text-[15.5px] sm:text-[17px] lg:text-[1.15rem] font-semibold text-[#111111] leading-snug">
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

            {/* Quick Clickable Links to Dedicated Studio Service Pages */}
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

        {/* ================= DESIGN ================= */}
        <section className="mt-12 sm:mt-16 lg:mt-[4.25rem]">
          <Reveal>
            <h2 className="text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
              Design
            </h2>
            <p className="mt-3 lg:mt-[0.8rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              We turn ideas into clear, effective design going beyond the brief
              to create work that’s thoughtful, practical, and built to last.
            </p>

            <h3 className="mt-8 sm:mt-10 lg:mt-[2.6rem] text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
              Design Essentials
            </h3>
            <div className="mt-4 lg:mt-[1.1rem] space-y-2 lg:space-y-[0.55rem] text-[15px] sm:text-[18px] lg:text-[1.24rem] font-light leading-relaxed text-[#111111]">
              <p>
                Art Direction / Packaging Design / Graphic Design / Wall Graphics
              </p>
              <p>
                Conceptual 3D / Digital Retouching / Signage Graphics /
                Illustrations
              </p>
              <p>Event Design / Events Content Design / Retail Design</p>
            </div>
          </Reveal>

          <Reveal
            delay={100}
            className="mt-8 sm:mt-10 lg:mt-[2.6rem] overflow-hidden"
          >
            <img
              src={service05}
              alt="The Ad Company red packaging design showcase"
              loading="lazy"
              decoding="async"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </Reveal>
        </section>

        {/* ================= CREATIVE ================= */}
        <section className="mt-14 sm:mt-20 lg:mt-[4.75rem]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
                Creative
              </h2>
              <Link
                to="/services/photography"
                className="inline-flex items-center gap-1 text-[13px] lg:text-[0.85rem] font-semibold text-[#F37021] hover:underline"
              >
                <span>Explore Photography</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-3 lg:mt-[0.8rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              In a world of repetition, we chase originality. Creativity is our
              signature. Our designers infuse every piece with their unique
              touch, always striving to craft a brand that’s not just seen, but
              truly remembered.
            </p>

            <h3 className="mt-8 sm:mt-10 lg:mt-[2.6rem] text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
              Creative Essentials
            </h3>
            <div className="mt-4 lg:mt-[1.1rem] space-y-2 lg:space-y-[0.55rem] text-[15px] sm:text-[18px] lg:text-[1.24rem] font-light leading-relaxed text-[#111111]">
              <p>
                Brand Campaigns / Tactical Creative Ideas / Motion Design /
                Digital Content Development / Key Visuals
              </p>
              <p>Social Media Content / Creative Content</p>
            </div>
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

        {/* ================= DIGITAL ================= */}
        <section className="mt-14 sm:mt-20 lg:mt-[4.75rem]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
                Digital
              </h2>
              <Link
                to="/services/social-media-management"
                className="inline-flex items-center gap-1 text-[13px] lg:text-[0.85rem] font-semibold text-[#F37021] hover:underline"
              >
                <span>Explore Social Media Management</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-3 lg:mt-[0.8rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              Digital is where brands build connections, spark conversations,
              and engage with their tribe. From timely campaigns to consistent
              content, our digital strategy is designed to help brands attract,
              retain, and captivate fans, followers, and the curious crowd
              online.
            </p>

            <h3 className="mt-8 sm:mt-10 lg:mt-[2.6rem] text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
              Digital Essentials
            </h3>
            <div className="mt-4 lg:mt-[1.1rem] space-y-2 lg:space-y-[0.55rem] text-[15px] sm:text-[18px] lg:text-[1.24rem] font-light leading-relaxed text-[#111111]">
              <p>
                Social Campaigns / Digital Content Creation / Instagram Content
              </p>
              <p>Digital Production / Interface Design / Animated Content</p>
              <p>Motion Design / Social Media Content Design / Web Design</p>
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

        {/* ================= FILMS ================= */}
        <section className="mt-14 sm:mt-20 lg:mt-[4.75rem]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
                Films
              </h2>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/services/videography"
                  className="inline-flex items-center gap-1 text-[13px] lg:text-[0.85rem] font-semibold text-[#F37021] hover:underline"
                >
                  <span>Videography</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/services/ai-video-creation"
                  className="inline-flex items-center gap-1 text-[13px] lg:text-[0.85rem] font-semibold text-[#F37021] hover:underline"
                >
                  <span>AI Video Creation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <p className="mt-3 lg:mt-[0.8rem] text-[15px] sm:text-[16.5px] lg:text-[1.12rem] font-light leading-[1.6] text-[#111111]">
              The true magic of film happens behind the scenes where ideas are
              molded, stories are brought to life, and every frame tells a
              deeper tale. From dynamic commercials to compelling animations and
              corporate films, we don’t just create; we shape unforgettable
              productions that leave an indelible mark.
            </p>

            <div className="mt-8 sm:mt-9 lg:mt-[2.4rem] space-y-2 lg:space-y-[0.55rem] text-[15px] sm:text-[18px] lg:text-[1.24rem] font-light leading-relaxed text-[#111111]">
              <p>
                Explanatory Film Concept / Social Media Films / 2D &amp; 3D
                Animation
              </p>
              <p>Corporate Videos / Reels / Story Content</p>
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
