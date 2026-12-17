import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import SeoHead from '../components/SeoHead';
import agencyPlayfull from '../assets/agency-playfull.webp';
import agencyDesign from '../assets/agency-design.webp';
import paperGrainBg from '../assets/paper-grain-bg.webp';
import logoDark from '../assets/logo-dark.webp';

const PROCESS_PILLARS = [
  {
    title: 'Understanding Your Brief',
    desc: 'We start by listening closely to your commercial goals, audience, and market in Dubai so every campaign begins with clear strategy and insight.',
  },
  {
    title: 'Developing the Creative Direction',
    desc: 'From brand storytelling and moodboards to scripts and campaign concepts, our creative directors shape ideas tailored to stand out in the UAE.',
  },
  {
    title: 'Producing and Delivering the Work',
    desc: 'Whether filming on location, shooting in studio, or managing monthly social calendars, we produce and deliver every asset ready for launch.',
  },
];

export default function Agency() {
  return (
    <div className="paper-grain-section w-full overflow-hidden">
      <SeoHead
        title="About The Ad Company | Creative Agency in Dubai"
        description="Get to know The Ad Company, a creative agency based in Dubai South. Discover our approach to telling brand stories through film, photography and social content."
        path="/agency"
      />

      {/* Subtle monochrome grain paper overlay matching Agency Page PSD */}
      <div
        className="paper-grain-overlay"
        style={{ backgroundImage: `url(${paperGrainBg})` }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Top Centered Title & Intro Copy */}
        <section className="mx-auto max-w-[920px] lg:max-w-[56rem] px-6 sm:px-10 lg:px-0 pt-14 sm:pt-20 lg:pt-[6rem] pb-14 sm:pb-20 lg:pb-[6rem] text-center">
          <Reveal>
            <p className="text-[12px] lg:text-[0.82rem] font-semibold tracking-[0.28em] text-[#F37021] uppercase mb-3">
              Meet the crew
            </p>
            <h1 className="text-[38px] sm:text-[52px] lg:text-[3.75rem] font-normal tracking-tight text-[#606060] leading-tight">
              About The Ad Company
            </h1>

            <h2 className="mt-7 sm:mt-9 lg:mt-[2.5rem] text-[20px] sm:text-[23px] lg:text-[1.5rem] font-bold text-[#F37021]">
              Who We Are
            </h2>

            <div className="mt-4 sm:mt-5 lg:mt-[1.25rem] mx-auto max-w-[740px] lg:max-w-[46rem] text-[15px] sm:text-[17px] lg:text-[1.15rem] leading-[1.68] text-[#111111] font-normal">
              <p>
                At The Ad Company, we tell engaging brand stories with a mix of
                creativity, curiosity, and fresh ideas.
              </p>
              <p className="mt-1">
                Our team focuses on creating designs that shape communication in
                the UAE. Based in Dubai South and trusted by many clients, we
                offer creative and brand solutions, all backed by strong
                strategy and insights.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Full-Width Playfull Editorial Illustration Banner (edge-to-edge) */}
        <section className="w-full">
          <Reveal delay={80}>
            <img
              src={agencyPlayfull}
              alt="Playful — Creative illustration by The Ad Company"
              loading="lazy"
              decoding="async"
              className="block w-full h-auto object-cover"
            />
          </Reveal>
        </section>

        {/* How We Work With Brands */}
        <section className="mx-auto max-w-[980px] lg:max-w-[60rem] px-6 sm:px-10 lg:px-0 py-14 sm:py-24 lg:py-[6rem]">
          <Reveal>
            <div className="text-center">
              <h2 className="text-[26px] sm:text-[34px] lg:text-[2.25rem] font-bold text-[#F37021] tracking-tight">
                How We Work With Brands
              </h2>
              <p className="mt-3 text-[16px] sm:text-[18.5px] lg:text-[1.22rem] font-normal text-[#111111] tracking-tight">
                We Design with Heart to Create Meaningful Connections.
              </p>
            </div>

            <div className="mt-10 sm:mt-12 lg:mt-[3rem] grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-[1.75rem]">
              {PROCESS_PILLARS.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#222222]/10 bg-white/80 p-6 lg:p-[1.75rem] shadow-[0_8px_24px_rgba(0,0,0,0.04)]"
                >
                  <span className="text-[12px] lg:text-[0.8rem] font-bold tracking-widest text-[#F37021]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-[18px] lg:text-[1.2rem] font-bold text-[#222222] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] lg:text-[0.95rem] font-light leading-relaxed text-[#444444]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Full-Width Workspace / Design Illustration Banner (edge-to-edge) */}
        <section className="w-full">
          <Reveal delay={80}>
            <img
              src={agencyDesign}
              alt="Creative studio workspace illustration in Dubai by The Ad Company"
              loading="lazy"
              decoding="async"
              className="block w-full h-auto object-cover"
            />
          </Reveal>
        </section>

        {/* Work With Our Dubai Team + Bottom Centered Logo */}
        <section className="mx-auto max-w-[920px] lg:max-w-[56rem] px-6 sm:px-10 lg:px-0 pt-14 sm:pt-20 lg:pt-[5.5rem] pb-14 sm:pb-24 lg:pb-[6rem] text-center">
          <Reveal>
            <h2 className="text-[26px] sm:text-[34px] lg:text-[2.25rem] font-bold text-[#222222] tracking-tight">
              Work With Our Dubai Team
            </h2>
            <p className="mt-3 mx-auto max-w-[600px] lg:max-w-[38rem] text-[15px] sm:text-[16.5px] lg:text-[1.08rem] font-light text-[#444444] leading-relaxed">
              Partner with our studio in Dubai South for brand films, commercial
              photography, AI campaigns, SEO, and monthly social media
              management.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/#request-quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#F37021] hover:bg-[#e06218] px-6 py-2.5 text-[13px] lg:text-[0.88rem] font-semibold text-white uppercase tracking-wider transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#222222]/20 bg-white/80 hover:border-[#F37021] hover:text-[#F37021] px-6 py-2.5 text-[13px] lg:text-[0.88rem] font-semibold text-[#222222] uppercase tracking-wider transition-colors"
              >
                <span>Explore Services</span>
              </Link>
            </div>

            <div className="mt-14 sm:mt-16 lg:mt-[4.5rem] flex items-center justify-center">
              <img
                src={logoDark}
                alt="THE AD COMPANY.ae"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-12 lg:h-[3.6rem] w-auto object-contain"
              />
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
