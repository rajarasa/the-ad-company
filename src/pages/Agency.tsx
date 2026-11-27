import agencyPlayfull from '../assets/agency-playfull.png';
import agencyDesign from '../assets/agency-design.png';
import paperGrainBg from '../assets/paper-grain-bg.jpg';
import logoDark from '../assets/logo-dark.png';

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
        <section className="mx-auto max-w-[920px] px-6 sm:px-10 pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 text-center">
          <h1 className="text-[44px] sm:text-[54px] md:text-[62px] font-normal tracking-tight text-[#555555] leading-tight">
            Agency
          </h1>

          <div className="mt-8 sm:mt-11 mx-auto max-w-[780px] space-y-1 text-[15px] sm:text-[17px] leading-[1.65] text-[#222222] font-normal">
            <p>
              At The Ad Company, we tell engaging brand stories with a mix of
              creativity, curiosity, and fresh ideas.
            </p>
            <p>
              Our team focuses on creating designs that shape communication in
              the UAE. Based in Dubai and trusted by many clients, we offer
              creative and brand solutions, all backed by strong strategy and
              insights.
            </p>
          </div>
        </section>

        {/* Full-Width Playfull Editorial Illustration Banner */}
        <section className="w-full">
          <img
            src={agencyPlayfull}
            alt="Playfull — Creative illustration by The Ad Company"
            className="block w-full h-auto object-cover"
          />
        </section>

        {/* Centered Statement */}
        <section className="mx-auto max-w-[920px] px-6 sm:px-10 py-16 sm:py-24 text-center">
          <p className="text-[16px] sm:text-[18.5px] font-normal text-[#222222] tracking-tight">
            We Design with Heart to Create Meaningful Connections.
          </p>
        </section>

        {/* Full-Width Workspace / Design Illustration Banner */}
        <section className="w-full">
          <img
            src={agencyDesign}
            alt="Design — Studio workspace illustration by The Ad Company"
            className="block w-full h-auto object-cover"
          />
        </section>

        {/* Bottom Centered Logo Mark with Generous White Space */}
        <section className="py-16 sm:py-24 md:py-28 flex items-center justify-center px-6">
          <img
            src={logoDark}
            alt="THE AD COMPANY.ae"
            className="h-11 sm:h-12 md:h-14 w-auto object-contain"
          />
        </section>
      </div>
    </div>
  );
}
