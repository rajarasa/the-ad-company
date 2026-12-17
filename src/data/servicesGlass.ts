import desertBg from '../assets/services-zip/desert.webp';
import pVideography from '../assets/services-zip/p-videography.webp';
import pPhotography from '../assets/services-zip/p-photography.webp';
import pAiVideo from '../assets/services-zip/p-ai-video-creation.webp';
import pSocialMedia from '../assets/services-zip/p-social-media-management.webp';
import pSeoAgency from '../assets/services-zip/p-seo-agency.webp';

import videoDodge from '../assets/services-zip/video-dodge.webp';
import video2 from '../assets/services-zip/video-2.webp';
import video4 from '../assets/services-zip/video-4.webp';

import btsStudio from '../assets/services-zip/bts-studio.webp';
import portraitBroom from '../assets/services-zip/portrait-broom.webp';
import portraitDark from '../assets/services-zip/portrait-dark.webp';
import portraitWitch from '../assets/services-zip/portrait-witch.webp';

// import aiChameleon2 from '../assets/services-zip/ai-chameleon-2.webp';
// import video5 from '../assets/services-zip/video-5.webp';
// import video6 from '../assets/services-zip/video-6.webp';
import aiMonkey from '../assets/services-zip/ai-monkey.webp';

import socialEpPerformance from '../assets/services-zip/social-ep-performance.webp';
import socialEpBeyond from '../assets/services-zip/social-ep-beyond.webp';
import socialEpProtects from '../assets/services-zip/social-ep-protects.webp';
import socialOpacDuo from '../assets/services-zip/social-opac-duo.webp';
import socialOpacSpider from '../assets/services-zip/social-opac-spider.webp';
import socialOpacMen from '../assets/services-zip/social-opac-men.webp';
import socialOpacWoman from '../assets/services-zip/social-opac-woman.webp';

import aiVideo01 from '../assets/services-zip/ai-office-video.mp4';
import aiVideo02 from '../assets/services-zip/ai-shoe-video.mp4';
import aiVideo03 from '../assets/services-zip/ai-decathlon-video.mp4';
import aiVideo04 from '../assets/services-zip/ai-bag-video.mp4';

export { desertBg, pSeoAgency, socialEpPerformance };

export interface ServiceStep {
  num: string;
  title: string;
  desc: string;
}

export interface ServiceSection {
  heading: string;
  intro: string;
  columns?: 2 | 3 | 4;
  steps?: ServiceStep[];
  highlights?: { label: string; detail: string }[];
}

export interface ServiceWorkItem {
  src: string;
  title: string;
  alt: string;
  type?: 'image' | 'video';
  poster?: string;
}

export interface ServiceInfoRow {
  label: string;
  value?: string;
  items?: string[];
}

export interface GlassServiceItem {
  num: string;
  name: string;
  fullName: string;
  heroTitle: string;
  heroIntro?: string;
  heroAlt: string;
  slug: string;
  fp: string;
  img: string;
  chip: [string, string];
  infoTitle: string;
  infoLeft: ServiceInfoRow[];
  infoRight: ServiceInfoRow[];
  metaTitle: string;
  metaDescription: string;
  sections: ServiceSection[];
  workHeading: string;
  recentWork: ServiceWorkItem[];
  ctaSection?: {
    heading: string;
    intro: string;
    buttonText: string;
  };
  footerCard: {
    thumb: string;
    thumbAlt: string;
    prefix: string;
    highlight: string;
    subtitle: string;
    metaLeft: [string, string];
    metaRight: [string, string];
  };
}

export const GLASS_SERVICES: GlassServiceItem[] = [
  {
    num: '01',
    name: 'Videography',
    fullName: 'Videography',
    heroTitle: 'Video Production in Dubai',
    heroAlt:
      'Video production crew and camera setup in Dubai by The Ad Company',
    slug: 'videography',
    fp: '50% 24%',
    img: pVideography,
    chip: ['Brand films', 'Reels · events'],
    infoTitle: 'Videography',
    infoLeft: [
      {
        label: 'Includes',
        items: ['Concept & script', 'Shoot & crew', 'Edit, grade & subtitles'],
      },
    ],
    infoRight: [
      { label: 'Formats', value: 'Reels · TikTok · YouTube · Web' },
      { label: 'Delivery', value: 'Main film + cut-downs' },
    ],
    metaTitle: 'Video Production in Dubai | The Ad Company',
    metaDescription:
      'Video production company in Dubai for brand films, corporate videos, Reels and events. We script, film and edit, with cuts sized for social media and web.',
    sections: [
      {
        heading: 'Videos We Produce',
        intro:
          'We plan, shoot and edit video for brands across Dubai and the UAE—combining storytelling, cinema lighting and fast delivery for every screen.',
        columns: 3,
        steps: [
          {
            num: '01',
            title: 'Brand Films and Commercials',
            desc: 'Hero brand films, product launch commercials and corporate stories filmed in our studio or on location across Dubai.',
          },
          {
            num: '02',
            title: 'Social Media Reels',
            desc: 'Vertical short-form videos crafted with tight pacing, hooks and subtitles for Instagram Reels, TikTok and paid campaigns.',
          },
          {
            num: '03',
            title: 'Event Coverage and Highlight Films',
            desc: 'Multi-camera coverage, leadership interviews and atmospheric highlight films capturing key moments from your launch or event.',
          },
        ],
      },
      {
        heading: 'From Brief to Final Cut',
        intro:
          'One dedicated Dubai production team handles every stage, keeping the visual direction clear from initial brief to final delivery.',
        columns: 4,
        steps: [
          {
            num: '01',
            title: 'Concept and Script',
            desc: 'We align on your goal and audience, then shape the creative angle, script and structured shot list.',
          },
          {
            num: '02',
            title: 'Pre-Production Planning',
            desc: 'Locations, casting, styling, crew call sheets and camera packages are locked before shoot day.',
          },
          {
            num: '03',
            title: 'Filming on Location',
            desc: 'Our crew manages camera movement, lighting and crisp location audio anywhere in Dubai and across the UAE.',
          },
          {
            num: '04',
            title: 'Editing, Colour Grading and Sound',
            desc: 'We cut the story, grade the footage, mix music and sound, and export tailored masters for social and web.',
          },
        ],
      },
    ],
    workHeading: 'Featured Video Projects',
    recentWork: [
      {
        src: videoDodge,
        title: 'Dodge — Desert Shoot Campaign',
        alt: 'Dodge SUV desert video shoot in Dubai by The Ad Company',
      },
      {
        src: video2,
        title: 'Dubai Automotive Commercial',
        alt: 'Automotive commercial filming frame in Dubai by The Ad Company',
      },
      {
        src: video4,
        title: 'Brand Story Film Production',
        alt: 'Brand commercial film production scene in Dubai by The Ad Company',
      },
    ],
    ctaSection: {
      heading: 'Get a Video Production Quote',
      intro:
        'Planning a brand film, product shoot, Instagram Reels batch or event coverage in Dubai? Tell us your timeline and deliverables for a custom quote.',
      buttonText: 'Request video quote',
    },
    footerCard: {
      thumb: videoDodge,
      thumbAlt:
        'Dodge SUV desert commercial shoot in Dubai by The Ad Company',
      prefix: 'NEW · ',
      highlight: 'DODGE',
      subtitle: 'DESERT SHOOT ↗',
      metaLeft: ['Latest work', 'by The Ad Company'],
      metaRight: ['Car film', 'behind the scenes'],
    },
  },
  {
    num: '02',
    name: 'Photography',
    fullName: 'Photography',
    heroTitle: 'Commercial Photography in Dubai',
    heroIntro:
      'From creative direction to final retouch, in our studio or on location.',
    heroAlt:
      'Commercial studio portrait photography lighting in Dubai by The Ad Company',
    slug: 'photography',
    fp: '50% 18%',
    img: pPhotography,
    chip: ['Campaigns', 'Product · portrait'],
    infoTitle: 'Photography',
    infoLeft: [
      {
        label: 'Includes',
        items: ['Creative direction', 'Studio or location', 'Retouching'],
      },
    ],
    infoRight: [
      { label: 'Use for', value: 'Ads · Social · Web · Print' },
      { label: 'Delivery', value: 'Edited image sets' },
    ],
    metaTitle: 'Commercial Photography in Dubai | The Ad Company',
    metaDescription:
      'Product and commercial photography in Dubai. Studio or location shoots for products, fashion and portraits, retouched and ready for web, social and print.',
    sections: [
      {
        heading: 'Photography for Brands and Campaigns',
        intro:
          'Every frame is art-directed, lit and styled to stand out on a busy feed while meeting billboard and print resolution standards.',
        columns: 3,
        steps: [
          {
            num: '01',
            title: 'Product Photography',
            desc: 'Crisp studio packshots, tabletop scenes and styled product imagery built for e-commerce, packaging and ad campaigns.',
          },
          {
            num: '02',
            title: 'Fashion and Campaign Photography',
            desc: 'Editorial lookbooks, seasonal launches and key visuals shot on seamless sets or iconic Dubai locations.',
          },
          {
            num: '03',
            title: 'Portrait Photography',
            desc: 'Expressive founder portraits, team headshots and character studies crafted with controlled studio lighting.',
          },
        ],
      },
      {
        heading: 'Planning Your Photoshoot',
        intro:
          'Structured pre-production ensures shoot days run smoothly with zero guesswork on lighting, styling or framing.',
        columns: 2,
        steps: [
          {
            num: '01',
            title: 'Creative Direction and Moodboards',
            desc: 'We align on visual references, palette, set styling and a clear shot list before cameras roll.',
          },
          {
            num: '02',
            title: 'Studio and Location Shoots',
            desc: 'Models, props, lighting and tethered on-set review so your team can approve shots live as we shoot.',
          },
        ],
      },
      {
        heading: 'Retouching and Image Delivery',
        intro:
          'Selected images undergo careful colour grading, skin and surface retouching, and multi-ratio exporting—giving you print-ready high-resolution files alongside lightweight web and social sets.',
      },
    ],
    workHeading: 'Selected Photography Work',
    recentWork: [
      {
        src: btsStudio,
        title: 'Dubai Studio BTS Campaign',
        alt: 'Behind-the-scenes studio photography setup in Dubai by The Ad Company',
      },
      {
        src: portraitBroom,
        title: 'Halloween Studio Portrait Series',
        alt: 'Themed Halloween studio portrait photography in Dubai by The Ad Company',
      },
      {
        src: portraitDark,
        title: 'Dark Editorial Portrait Shoot',
        alt: 'Moody dark editorial fashion portrait shot in Dubai by The Ad Company',
      },
    ],
    footerCard: {
      thumb: portraitWitch,
      thumbAlt:
        'Themed Halloween studio portrait set in Dubai by The Ad Company',
      prefix: 'NEW · ',
      highlight: 'HALLOWEEN',
      subtitle: 'PORTRAIT SET ↗',
      metaLeft: ['Latest work', 'by The Ad Company'],
      metaRight: ['Themed', 'studio shoot'],
    },
  },
  {
    num: '03',
    name: 'AI Video',
    fullName: 'AI Video Creation',
    heroTitle: 'AI Video Production in Dubai',
    heroAlt:
      'AI generated futuristic visual scene created in Dubai by The Ad Company',
    slug: 'ai-video-creation',
    fp: '40% 28%',
    img: pAiVideo,
    chip: ['AI ads', 'Characters · worlds'],
    infoTitle: 'AI Video Creation',
    infoLeft: [
      {
        label: 'Includes',
        items: ['Idea & script', 'Look & characters', 'Edit, music & voice'],
      },
    ],
    infoRight: [
      { label: 'Best for', value: 'High-concept ideas · Brand mascots' },
      { label: 'Delivery', value: 'Every format you need' },
    ],
    metaTitle: 'AI Video Production in Dubai | The Ad Company',
    metaDescription:
      'Create AI video ads with original characters and scenes built around your brand. Our Dubai team develops the script, shapes the visuals and edits the final film.',
    sections: [
      {
        heading: 'AI Video Ads for Brands',
        intro:
          'Turn ambitious creative concepts—that would otherwise require months of CGI or costly location builds—into distinctive video campaigns built around your brand.',
        columns: 2,
        steps: [
          {
            num: '01',
            title: 'Campaign Concepts',
            desc: 'High-impact launch hooks, surreal product visuals and playful story angles engineered to capture attention on social feeds.',
          },
          {
            num: '02',
            title: 'Original Characters and Worlds',
            desc: 'Consistent brand mascots, custom environments and stylised visual universes designed specifically for your identity.',
          },
        ],
      },
      {
        heading: 'How We Create an AI Video',
        intro:
          'We pair generative AI workflows with hands-on art direction, sound design and finishing so every film looks cohesive and polished.',
        columns: 4,
        steps: [
          {
            num: '01',
            title: 'Idea and Script',
            desc: 'We write the concept and script tailored to your product, audience and campaign platform.',
          },
          {
            num: '02',
            title: 'Character and Scene Design',
            desc: 'We design the visual style and characters, sharing approved style frames before animating shots.',
          },
          {
            num: '03',
            title: 'Video Generation and Refinement',
            desc: 'Every shot is generated, curated and refined so motion, lighting and continuity stay tight.',
          },
          {
            num: '04',
            title: 'Editing, Sound and Voiceover',
            desc: 'We edit scenes together with custom music, sound effects, voice-over and text in every required ratio.',
          },
        ],
      },
    ],
    workHeading: 'Selected AI Video Projects',
    recentWork: [
      {
        src: aiVideo01,
        title: 'The Wild Workforce — Animal Character Animation',
        alt: 'AI-generated video campaign by The Ad Company',
        type: 'video',
      },
      {
        src: aiVideo02,
        title: 'Catch the Pace — Cinematic Footwear Advertisement',
        alt: 'AI-generated creative video production by The Ad Company',
        type: 'video',
      },
      {
        src: aiVideo03,
        title: '11.11: Game On! — Singles\' Day Promotional Campaign',
        alt: 'AI-generated brand video by The Ad Company',
        type: 'video',
      },
      {
        src: aiVideo04,
        title: 'Beyond the Horizon — Cinematic Backpack Advertisement',
        alt: 'AI-generated brand video by The Ad Company',
        type: 'video',
      }
      // {
      //   src: aiChameleon2,
      //   title: 'Chameleon Studio Concept',
      //   alt: 'AI generated colourful chameleon studio campaign frame by The Ad Company',
      // },
      // {
      //   src: video5,
      //   title: 'Animals at Work — Office Series',
      //   alt: 'Animals at Work AI office video series frame by The Ad Company',
      // },
      // {
      //   src: video6,
      //   title: 'Animals at Work — Character Campaign',
      //   alt: 'Animals at Work bespoke AI character ad visual by The Ad Company',
      // },
    ],
    ctaSection: {
      heading: 'Discuss Your AI Video Idea',
      intro:
        'Have an imaginative concept, mascot or launch campaign in mind? Share your brief with The Ad Company AI studio and we will map out the visual direction.',
      buttonText: 'Discuss your idea',
    },
    footerCard: {
      thumb: aiMonkey,
      thumbAlt: 'Animals at Work AI monkey character campaign by The Ad Company',
      prefix: 'NEW · ',
      highlight: 'AI',
      subtitle: 'CHARACTER SET ↗',
      metaLeft: ['Latest work', 'by The Ad Company'],
      metaRight: ['Animals at work', 'AI series'],
    },
  },
  {
    num: '04',
    name: 'Social Media',
    fullName: 'Social Media Marketing',
    heroTitle: 'Social Media Marketing Agency in Dubai',
    heroAlt:
      'Social media campaign production and strategy studio in Dubai by The Ad Company',
    slug: 'social-media-management',
    fp: '50% 22%',
    img: pSocialMedia,
    chip: ['Monthly plans', 'Design · posting'],
    infoTitle: 'Social Media Marketing',
    infoLeft: [
      {
        label: 'Includes',
        items: ['Strategy & calendar', 'Post design & captions', 'Replies & reports'],
      },
    ],
    infoRight: [
      { label: 'Platforms', value: 'Instagram · TikTok · LinkedIn · Facebook' },
      { label: 'Delivery', value: 'Monthly, approved by you' },
    ],
    metaTitle: 'Social Media Marketing in Dubai | The Ad Company',
    metaDescription:
      'Social media marketing agency in Dubai. Monthly content for Instagram, TikTok, LinkedIn and Facebook: posts, Reels, community management, paid ads and reports.',
    sections: [
      {
        heading: 'Social Media Strategy',
        intro:
          'Every active feed starts with a clear plan built around your audience in Dubai and across the UAE.',
        columns: 2,
        steps: [
          {
            num: '01',
            title: 'Account and Competitor Review',
            desc: 'We audit your current channels, positioning and local competitors to set clear content pillars and posting goals.',
          },
          {
            num: '02',
            title: 'Monthly Content Calendar',
            desc: 'Each month you receive a structured calendar of posts, Stories and Reels to review and approve ahead of launch.',
          },
        ],
      },
      {
        heading: 'Social Media Content Creation',
        intro:
          'We design and produce every post in-house—combining visual polish with hooks written to earn attention and saves.',
        columns: 2,
        steps: [
          {
            num: '01',
            title: 'Reels and Short-Form Video',
            desc: 'Vertical video concepts, edits, motion titles and pacing crafted specifically for Instagram Reels and TikTok discovery.',
          },
          {
            num: '02',
            title: 'Posts, Stories and Captions',
            desc: 'Campaign graphics, carousels, interactive Stories and brand-aligned copywriting with targeted hashtags.',
          },
        ],
      },
      {
        heading: 'Account Management and Reporting',
        intro:
          'Once approved, our team handles day-to-day execution and turns performance insights into sharper monthly results.',
        columns: 3,
        steps: [
          {
            num: '01',
            title: 'Publishing and Scheduling',
            desc: 'Consistent posting across Instagram, TikTok, LinkedIn and Facebook timed to peak UAE engagement windows.',
          },
          {
            num: '02',
            title: 'Community Management',
            desc: 'Prompt, brand-safe replies to comments and DMs so your audience feels heard while you run your business.',
          },
          {
            num: '03',
            title: 'Monthly Performance Reports',
            desc: 'Simple, clear reports highlighting reach, engagement, audience growth and top-performing content formats.',
          },
        ],
      },
      {
        heading: 'Paid Social Media Advertising',
        intro:
          'Alongside organic growth, we plan, launch and optimise paid social campaigns across Meta (Instagram and Facebook), TikTok and LinkedIn—combining UAE geo-targeting, creative A/B testing, retargeting funnels and clear lead or conversion tracking so every dirham works harder.',
        highlights: [
          {
            label: 'Instagram & Facebook (Meta Ads)',
            detail:
              'Reels, Stories and carousel ad sets structured for awareness, WhatsApp enquiries and website conversions across the UAE.',
          },
          {
            label: 'TikTok Ads',
            detail:
              'Native vertical spark ads and short-form hook variations built to reach high-intent younger audiences in Dubai.',
          },
          {
            label: 'LinkedIn Campaigns',
            detail:
              'B2B lead generation and decision-maker targeting by industry, role and company size for corporate services.',
          },
        ],
      },
    ],
    workHeading: 'Social Media Work',
    recentWork: [
      {
        src: socialEpBeyond,
        title: 'EP Packaging — Beyond The Package',
        alt: 'EP Packaging Beyond The Package social media poster by The Ad Company',
      },
      {
        src: socialEpProtects,
        title: 'EP Packaging — Packaging That Protects',
        alt: 'EP Packaging Packaging That Protects campaign visual by The Ad Company',
      },
      {
        src: socialOpacDuo,
        title: 'OPAC Eyewear — Visible By Choice',
        alt: 'OPAC Eyewear Visible By Choice duo eyewear campaign by The Ad Company',
      },
      {
        src: socialOpacSpider,
        title: 'OPAC Eyewear — Collection 001',
        alt: 'OPAC Eyewear Collection 001 editorial social visual by The Ad Company',
      },
      {
        src: socialOpacMen,
        title: 'OPAC Eyewear — Men Portrait Campaign',
        alt: 'OPAC Eyewear men sunglasses campaign visual by The Ad Company',
      },
      {
        src: socialOpacWoman,
        title: 'OPAC Eyewear — SS26 Limited',
        alt: 'OPAC Eyewear SS26 Limited social media visual by The Ad Company',
      },
    ],
    footerCard: {
      thumb: socialEpPerformance,
      thumbAlt:
        'EP Packaging Built For Performance social media campaign by The Ad Company',
      prefix: 'NEW · ',
      highlight: 'EP',
      subtitle: 'SOCIAL SET ↗',
      metaLeft: ['Latest work', 'by The Ad Company'],
      metaRight: ['Packaging', 'campaign series'],
    },
  },
  {
    num: '05',
    name: 'SEO',
    fullName: 'SEO Services',
    heroTitle: 'SEO Agency in Dubai',
    heroAlt: 'SEO analytics and Google rankings report by The Ad Company Dubai',
    slug: 'seo',
    fp: '50% 50%',
    img: pSeoAgency,
    chip: ['Search growth', 'Audits · rankings'],
    infoTitle: 'SEO Services',
    infoLeft: [
      {
        label: 'Includes',
        items: ['Technical SEO audits', 'Keyword research', 'On-page optimisation'],
      },
    ],
    infoRight: [
      { label: 'Focus', value: 'Google Search · Maps · Speed · Structure' },
      { label: 'Delivery', value: 'Monthly SEO reports' },
    ],
    metaTitle: 'SEO Agency in Dubai | The Ad Company',
    metaDescription:
      'SEO agency in Dubai offering technical audits, keyword research and on-page SEO to grow your Google rankings, organic traffic and enquiries across the UAE.',
    sections: [],
    workHeading: 'How We Approach Your Website',
    recentWork: [],
    footerCard: {
      thumb: videoDodge,
      thumbAlt:
        'Dodge SUV desert commercial shoot in Dubai by The Ad Company',
      prefix: 'NEW · ',
      highlight: 'DODGE',
      subtitle: 'DESERT SHOOT ↗',
      metaLeft: ['Latest work', 'by The Ad Company'],
      metaRight: ['Car film', 'behind the scenes'],
    },
  },
];

export function getServiceBySlug(slug?: string): GlassServiceItem {
  const clean = (slug || '').replace(/\.html$/i, '').toLowerCase();
  return GLASS_SERVICES.find((s) => s.slug === clean) ?? GLASS_SERVICES[0];
}
