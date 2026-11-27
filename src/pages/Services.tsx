import paperGrainBg from '../assets/paper-grain-bg.jpg';
import logoDark from '../assets/logo-dark.png';
import service04 from '../assets/service-04.jpg';
import service05 from '../assets/service-05.jpg';
import service06 from '../assets/service-06.jpg';
import service07 from '../assets/service-07.jpg';
import service08 from '../assets/service-08.jpg';

export default function Services() {
  return (
    <div className="paper-grain-section w-full overflow-hidden">
      {/* Subtle monochrome grain paper overlay matching Service Page PSD */}
      <div
        className="paper-grain-overlay"
        style={{ backgroundImage: `url(${paperGrainBg})` }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[960px] px-6 sm:px-10 pt-14 sm:pt-20 md:pt-24">
        {/* ================= TOP EDITORIAL HEADER ================= */}
        <header>
          <h1 className="leading-[1.12] tracking-tight text-[#555555]">
            <span className="block text-[34px] sm:text-[46px] md:text-[56px] font-normal">
              Agency Services by
            </span>
            <span className="block text-[34px] sm:text-[46px] md:text-[56px] font-display font-extrabold">
              The <span className="text-[#F37021]">Ad</span> Company
            </span>
          </h1>

          <p className="mt-8 sm:mt-10 text-[15.5px] sm:text-[17px] font-semibold text-[#222222] leading-snug">
            We don’t just design we create with heart to connect with your
            audience.
          </p>

          <p className="mt-5 text-[15px] sm:text-[16.5px] font-light leading-[1.6] text-[#222222]">
            At <strong className="font-semibold">The Ad Company</strong>, we
            deliver clear, effective solutions that stand out and connect with
            your audience. Our work is thoughtful, distinctive, and designed to
            make an impact. Explore our world and see what your brand can
            become.
          </p>

          {/* Hero Showcase: Suzuki in Dubai Cityscape */}
          <div className="mt-10 sm:mt-12 overflow-hidden">
            <img
              src={service04}
              alt="Suzuki automotive campaign in Dubai cityscape"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </div>
        </header>

        {/* ================= DESIGN ================= */}
        <section className="mt-14 sm:mt-16">
          <h2 className="text-[21px] sm:text-[23px] font-bold text-[#F37021]">
            Design
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16.5px] font-light leading-[1.6] text-[#222222]">
            We turn ideas into clear, effective design going beyond the brief to
            create work that’s thoughtful, practical, and built to last.
          </p>

          <h3 className="mt-9 sm:mt-10 text-[21px] sm:text-[23px] font-bold text-[#F37021]">
            Design Essentials
          </h3>
          <div className="mt-4 space-y-2 text-[16px] sm:text-[18px] font-light leading-relaxed text-[#222222]">
            <p>
              Art Direction / Packaging Design / Graphic Design / Wall Graphics
            </p>
            <p>
              Conceptual 3D / Digital Retouching / Signage Graphics /
              Illustrations
            </p>
            <p>Event Design / Events Content Design / Retail Design</p>
          </div>

          <div className="mt-8 sm:mt-10 overflow-hidden">
            <img
              src={service05}
              alt="The Ad Company red packaging design showcase"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </div>
        </section>

        {/* ================= CREATIVE ================= */}
        <section className="mt-16 sm:mt-20">
          <h2 className="text-[21px] sm:text-[23px] font-bold text-[#F37021]">
            Creative
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16.5px] font-light leading-[1.6] text-[#222222]">
            In a world of repetition, we chase originality. Creativity is our
            signature. Our designers infuse every piece with their unique touch,
            always striving to craft a brand that’s not just seen, but truly
            remembered.
          </p>

          <h3 className="mt-9 sm:mt-10 text-[21px] sm:text-[23px] font-bold text-[#F37021]">
            Creative Essentials
          </h3>
          <div className="mt-4 space-y-2 text-[16px] sm:text-[18px] font-light leading-relaxed text-[#222222]">
            <p>
              Brand Campaigns / Tactical Creative Ideas / Motion Design /
              Digital Content Development / Key Visuals
            </p>
            <p>Social Media Content / Creative Content</p>
          </div>

          <div className="mt-8 sm:mt-10 overflow-hidden">
            <img
              src={service06}
              alt="CBD One Visa creative campaign banner"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </div>
        </section>

        {/* ================= DIGITAL ================= */}
        <section className="mt-16 sm:mt-20">
          <h2 className="text-[21px] sm:text-[23px] font-bold text-[#F37021]">
            Digital
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16.5px] font-light leading-[1.6] text-[#222222]">
            Digital is where brands build connections, spark conversations, and
            engage with their tribe. From timely campaigns to consistent
            content, our digital strategy is designed to help brands attract,
            retain, and captivate fans, followers, and the curious crowd online.
          </p>

          <h3 className="mt-9 sm:mt-10 text-[21px] sm:text-[23px] font-bold text-[#F37021]">
            Digital Essentials
          </h3>
          <div className="mt-4 space-y-2 text-[16px] sm:text-[18px] font-light leading-relaxed text-[#222222]">
            <p>Social Campaigns / Digital Content Creation / Instagram Content</p>
            <p>Digital Production / Interface Design / Animated Content</p>
            <p>Motion Design / Social Media Content Design / Web Design</p>
          </div>

          <div className="mt-8 sm:mt-10 overflow-hidden">
            <img
              src={service07}
              alt="Social media and mobile digital grid showcase"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </div>
        </section>

        {/* ================= FILMS ================= */}
        <section className="mt-16 sm:mt-20">
          <h2 className="text-[21px] sm:text-[23px] font-bold text-[#F37021]">
            Films
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16.5px] font-light leading-[1.6] text-[#222222]">
            The true magic of film happens behind the scenes where ideas are
            molded, stories are brought to life, and every frame tells a deeper
            tale. From dynamic commercials to compelling animations and
            corporate films, we don’t just create; we shape unforgettable
            productions that leave an indelible mark.
          </p>

          <div className="mt-8 sm:mt-9 space-y-2 text-[16px] sm:text-[18px] font-light leading-relaxed text-[#222222]">
            <p>
              Explanatory Film Concept / Social Media Films / 2D &amp; 3D
              Animation
            </p>
            <p>Corporate Videos / Reels / Story Content</p>
          </div>

          <div className="mt-8 sm:mt-10 overflow-hidden">
            <img
              src={service08}
              alt="Suzuki Jimny desert sunset film showcase"
              className="w-full h-auto aspect-[12/5] object-cover block"
            />
          </div>
        </section>

        {/* ================= BOTTOM CENTERED LOGO ================= */}
        <section className="py-16 sm:py-24 md:py-28 flex items-center justify-center">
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
