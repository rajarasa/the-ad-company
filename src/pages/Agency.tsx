import Reveal from '../components/Reveal';
import agencyPlayfull from '../assets/agency-playfull.webp';
import agencyDesign from '../assets/agency-design.webp';
import paperGrainBg from '../assets/paper-grain-bg.webp';
import logoDark from '../assets/logo-dark.webp';

export default function Agency() {
  return (
    <div className="paper-grain-section w-full overflow-hidden">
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
            <h1 className="text-[38px] sm:text-[52px] lg:text-[3.75rem] font-normal tracking-tight text-[#606060] leading-tight">
              Agency
            </h1>

            <div className="mt-8 sm:mt-11 lg:mt-[3.25rem] mx-auto max-w-[740px] lg:max-w-[46rem] text-[15px] sm:text-[17px] lg:text-[1.15rem] leading-[1.68] text-[#111111] font-normal">
              <p>
                At The Ad Company, we tell engaging brand stories with a mix of
                creativity, curiosity, and fresh ideas.
              </p>
              <p className="mt-1">
                Our team focuses on creating designs that shape communication in
                the UAE. Based in Dubai and trusted by many clients, we offer
                creative and brand solutions, all backed by strong strategy and
                insights.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Full-Width Playfull Editorial Illustration Banner (edge-to-edge) */}
        <section className="w-full">
          <Reveal delay={80}>
            <img
              src={agencyPlayfull}
              alt="Playfull — Creative illustration by The Ad Company"
              loading="lazy"
              decoding="async"
              className="block w-full h-auto object-cover"
            />
          </Reveal>
        </section>

        {/* Centered Statement */}
        <section className="mx-auto max-w-[920px] lg:max-w-[56rem] px-6 sm:px-10 lg:px-0 py-14 sm:py-24 lg:py-[6.5rem] text-center">
          <Reveal>
            <p className="text-[16px] sm:text-[18.5px] lg:text-[1.22rem] font-normal text-[#111111] tracking-tight">
              We Design with Heart to Create Meaningful Connections.
            </p>
          </Reveal>
        </section>

        {/* Full-Width Workspace / Design Illustration Banner (edge-to-edge) */}
        <section className="w-full">
          <Reveal delay={80}>
            <img
              src={agencyDesign}
              alt="Design — Studio workspace illustration by The Ad Company"
              loading="lazy"
              decoding="async"
              className="block w-full h-auto object-cover"
            />
          </Reveal>
        </section>

        {/* Bottom Centered Logo Mark with Generous White Space */}
        <section className="py-14 sm:py-24 lg:py-[6.5rem] flex items-center justify-center px-6">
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
