import desertBg from '../assets/services-zip/desert.webp';
import pVideography from '../assets/services-zip/p-videography.webp';
import pPhotography from '../assets/services-zip/p-photography.webp';
import pAiVideo from '../assets/services-zip/p-ai-video-creation.webp';
import pSocialMedia from '../assets/services-zip/p-social-media-management.webp';

import videoDodge from '../assets/services-zip/video-dodge.webp';
import video2 from '../assets/services-zip/video-2.webp';
import video4 from '../assets/services-zip/video-4.webp';

import btsStudio from '../assets/services-zip/bts-studio.webp';
import portraitBroom from '../assets/services-zip/portrait-broom.webp';
import portraitDark from '../assets/services-zip/portrait-dark.webp';
import portraitWitch from '../assets/services-zip/portrait-witch.webp';

import aiChameleon2 from '../assets/services-zip/ai-chameleon-2.webp';
import video5 from '../assets/services-zip/video-5.webp';
import video6 from '../assets/services-zip/video-6.webp';
import aiMonkey from '../assets/services-zip/ai-monkey.webp';

import socialEpi from '../assets/services-zip/social-epi.webp';
import socialEpPerformance from '../assets/services-zip/social-ep-performance.webp';
import socialEpBeyond from '../assets/services-zip/social-ep-beyond.webp';
import socialEpProtects from '../assets/services-zip/social-ep-protects.webp';
import socialOpacDuo from '../assets/services-zip/social-opac-duo.webp';
import socialOpacSpider from '../assets/services-zip/social-opac-spider.webp';
import socialOpacMen from '../assets/services-zip/social-opac-men.webp';
import socialOpacWoman from '../assets/services-zip/social-opac-woman.webp';
import binCVideo from '../assets/services-zip/bin-c.mp4';
import binCPoster from '../assets/services-zip/bin-c-poster.webp';
import socialBint from '../assets/services-zip/social-bint.webp';
import socialLoe from '../assets/services-zip/social-loe.webp';

export { desertBg, socialEpPerformance };

export interface ServiceStep {
  num: string;
  title: string;
  desc: string;
}

export interface ServiceWorkItem {
  src: string;
  alt: string;
  type?: 'image' | 'video';
  poster?: string;
}

export interface GlassServiceItem {
  num: string;
  name: string;
  fullName: string;
  heroTitle: string;
  slug: string;
  fp: string;
  img: string;
  chip: [string, string];
  spec: string[];
  spec2: string[];
  metaTitle: string;
  metaDescription: string;
  panelHeading: string;
  panelIntro: string;
  steps: ServiceStep[];
  recentWork: ServiceWorkItem[];
  footerCard: {
    thumb: string;
    thumbAlt: string;
    prefix: string;
    highlight: string;
    subtitle: string;
    metaLeft: [string, string, string];
    metaRight: [string, string];
  };
}

export const GLASS_SERVICES: GlassServiceItem[] = [
  {
    num: '01',
    name: 'Videography',
    fullName: 'Videography',
    heroTitle: 'VIDEOGRAPHY',
    slug: 'videography',
    fp: '50% 24%',
    img: pVideography,
    chip: ['Brand films', 'Reels · events'],
    spec: [
      'Videography',
      'By The Ad Co. studio',
      'Dubai, UAE',
      '',
      'Includes',
      'Concept and script',
      'Shoot and crew',
      'Edit, grade, subtitles',
    ],
    spec2: [
      'Formats:',
      'Reels · TikTok',
      'YouTube · Web',
      '',
      'Delivery:',
      'Main film + cut-downs',
    ],
    metaTitle: 'Videography in Dubai | THE AD COMPANY.',
    metaDescription:
      'Brand films, Reels and event coverage that keep people watching. Videography services in Dubai, UAE by THE AD COMPANY.',
    panelHeading: 'Video production in Dubai, from idea to final cut',
    panelIntro:
      'We plan, shoot and edit video for brands that need to be seen. Short Reels for social media, longer brand films for your website, and event coverage that captures the day. One team handles everything, so the story stays clear from the first idea to the last frame.',
    steps: [
      {
        num: '01',
        title: 'Concept and script',
        desc: 'We start with your goal and audience, then shape the idea, the message and a simple script or shot list.',
      },
      {
        num: '02',
        title: 'Pre-production',
        desc: 'Locations, casting, styling, schedule and equipment are planned before the shoot, so the day runs smoothly.',
      },
      {
        num: '03',
        title: 'Shoot',
        desc: 'Our crew handles camera, lighting and sound on set or on location anywhere in the UAE.',
      },
      {
        num: '04',
        title: 'Edit and delivery',
        desc: 'We edit, colour grade and add music and subtitles, then deliver versions sized for Reels, TikTok, YouTube and your website.',
      },
    ],
    recentWork: [
      { src: videoDodge, alt: 'Videography project by THE AD COMPANY.' },
      { src: video2, alt: 'Videography project by THE AD COMPANY.' },
      { src: video4, alt: 'Videography project by THE AD COMPANY.' },
    ],
    footerCard: {
      thumb: videoDodge,
      thumbAlt: 'Dodge project',
      prefix: 'NEW · ',
      highlight: 'DODGE',
      subtitle: 'DESERT SHOOT ↗',
      metaLeft: ['Latest work', 'by The Ad Co.', '2026'],
      metaRight: ['Car film', 'behind the scenes'],
    },
  },
  {
    num: '02',
    name: 'Photography',
    fullName: 'Photography',
    heroTitle: 'PHOTOGRAPHY',
    slug: 'photography',
    fp: '50% 18%',
    img: pPhotography,
    chip: ['Campaigns', 'Product · portrait'],
    spec: [
      'Photography',
      'By The Ad Co. studio',
      'Dubai, UAE',
      '',
      'Includes',
      'Creative direction',
      'Studio or location',
      'Retouching',
    ],
    spec2: [
      'Use for:',
      'Ads · Social',
      'Web · Print',
      '',
      'Delivery:',
      'Edited image sets',
    ],
    metaTitle: 'Photography in Dubai | THE AD COMPANY.',
    metaDescription:
      'Product, portrait and campaign photography shot in our studio or on location. Photography services in Dubai, UAE by THE AD COMPANY.',
    panelHeading: 'Photography that stops the scroll',
    panelIntro:
      'Fashion, portraits, products and themed campaigns, lit and styled with care. Every frame is planned to stand out on a busy feed and to look just as good on a billboard or your website.',
    steps: [
      {
        num: '01',
        title: 'Creative direction',
        desc: 'We agree on the look, the mood and the shot list, and share a moodboard before anything is booked.',
      },
      {
        num: '02',
        title: 'Planning',
        desc: 'Studio or location, models, styling, props and make-up are arranged around your brand.',
      },
      {
        num: '03',
        title: 'Shoot day',
        desc: 'We light and shoot each set-up, checking images on screen as we go so you can give feedback live.',
      },
      {
        num: '04',
        title: 'Retouch and delivery',
        desc: 'Selected images are colour corrected and retouched, then delivered in sizes for print, web and social media.',
      },
    ],
    recentWork: [
      { src: btsStudio, alt: 'Photography project by THE AD COMPANY.' },
      { src: portraitBroom, alt: 'Photography project by THE AD COMPANY.' },
      { src: portraitDark, alt: 'Photography project by THE AD COMPANY.' },
    ],
    footerCard: {
      thumb: portraitWitch,
      thumbAlt: 'Halloween project',
      prefix: 'NEW · ',
      highlight: 'HALLOWEEN',
      subtitle: 'PORTRAIT SET ↗',
      metaLeft: ['Latest work', 'by The Ad Co.', '2026'],
      metaRight: ['Themed', 'studio shoot'],
    },
  },
  {
    num: '03',
    name: 'AI Video',
    fullName: 'AI Video Creation',
    heroTitle: 'AI VIDEO CREATION',
    slug: 'ai-video-creation',
    fp: '40% 28%',
    img: pAiVideo,
    chip: ['AI ads', 'Characters · worlds'],
    spec: [
      'AI Video Creation',
      'By The Ad Co. studio',
      'Dubai, UAE',
      '',
      'Includes',
      'Idea and script',
      'Look and characters',
      'Edit, music, voice',
    ],
    spec2: [
      'Best for:',
      'Ideas too costly',
      'to film',
      '',
      'Delivery:',
      'Every format you need',
    ],
    metaTitle: 'AI Video Creation in Dubai | THE AD COMPANY.',
    metaDescription:
      'AI ads, characters and visuals that would cost a fortune to film. AI Video Creation services in Dubai, UAE by THE AD COMPANY.',
    panelHeading: 'AI video and visuals for bold brands',
    panelIntro:
      'Some ideas are too expensive, too risky or simply impossible to film. With AI we create characters, worlds and full video ads in days instead of months, then finish them by hand so they look polished and on-brand.',
    steps: [
      {
        num: '01',
        title: 'Idea and script',
        desc: 'We write the concept and script around your product, audience and platform.',
      },
      {
        num: '02',
        title: 'Look and characters',
        desc: 'We design the visual style and any characters, and share stills for your approval first.',
      },
      {
        num: '03',
        title: 'Generate and refine',
        desc: 'Scenes are generated, selected and refined until every shot matches the approved look.',
      },
      {
        num: '04',
        title: 'Edit, sound and delivery',
        desc: 'We edit the scenes together with music, voice-over and text, and deliver in every format you need.',
      },
    ],
    recentWork: [
      { src: aiChameleon2, alt: 'AI Video Creation project by THE AD COMPANY.' },
      { src: video5, alt: 'AI Video Creation project by THE AD COMPANY.' },
      { src: video6, alt: 'AI Video Creation project by THE AD COMPANY.' },
    ],
    footerCard: {
      thumb: aiMonkey,
      thumbAlt: 'AI project',
      prefix: 'NEW · ',
      highlight: 'AI',
      subtitle: 'CHARACTER SET ↗',
      metaLeft: ['Latest work', 'by The Ad Co.', '2026'],
      metaRight: ['Animals at work', 'AI series'],
    },
  },
  {
    num: '04',
    name: 'Social Media',
    fullName: 'Social Media Management',
    heroTitle: 'SOCIAL MEDIA MANAGEMENT',
    slug: 'social-media-management',
    fp: '50% 22%',
    img: pSocialMedia,
    chip: ['Monthly plans', 'Design · posting'],
    spec: [
      'Social Media Mgmt.',
      'By The Ad Co. studio',
      'Dubai, UAE',
      '',
      'Includes',
      'Strategy and calendar',
      'Post design, captions',
      'Replies and reports',
    ],
    spec2: [
      'Platforms:',
      'Instagram · TikTok',
      'LinkedIn · Facebook',
      '',
      'Delivery:',
      'Monthly, approved by you',
    ],
    metaTitle: 'Social Media Management in Dubai | THE AD COMPANY.',
    metaDescription:
      'Strategy, content and posting handled every month, so you can run your business. Social Media Management services in Dubai, UAE by THE AD COMPANY.',
    panelHeading: 'Social media handled, start to finish',
    panelIntro:
      'We build the look of your page, create the posts and keep your accounts active and consistent. You approve the plan, and we take care of the design, captions, posting and replies.',
    steps: [
      {
        num: '01',
        title: 'Audit and strategy',
        desc: 'We review your current pages and competitors, then set clear goals, content themes and a posting rhythm.',
      },
      {
        num: '02',
        title: 'Content calendar',
        desc: 'Each month you receive a calendar of posts, stories and Reels to review and approve.',
      },
      {
        num: '03',
        title: 'Create and post',
        desc: 'We design the posts, write the captions and hashtags, and publish them on schedule.',
      },
      {
        num: '04',
        title: 'Engage and report',
        desc: 'We reply to comments and messages, and share a simple monthly report on what worked.',
      },
    ],
    recentWork: [
      {
        src: socialEpi,
        alt: 'EP Packaging — 6-panel social media campaign by THE AD COMPANY.',
      },
      {
        src: socialEpBeyond,
        alt: 'EP Packaging — Beyond The Package by THE AD COMPANY.',
      },
      {
        src: binCVideo,
        type: 'video',
        poster: binCPoster,
        alt: 'OPAC Eyewear — Social media reel by THE AD COMPANY.',
      },
      {
        src: socialEpProtects,
        alt: 'EP Packaging — Packaging That Protects by THE AD COMPANY.',
      },
      {
        src: socialOpacDuo,
        alt: 'OPAC Eyewear — Visible By Choice duo campaign by THE AD COMPANY.',
      },
      {
        src: socialOpacSpider,
        alt: 'OPAC Eyewear — Collection 001 editorial by THE AD COMPANY.',
      },
      {
        src: socialOpacMen,
        alt: 'OPAC Eyewear — Men portrait campaign by THE AD COMPANY.',
      },
      {
        src: socialOpacWoman,
        alt: 'OPAC Eyewear — SS26 Limited campaign by THE AD COMPANY.',
      },
      {
        src: socialBint,
        alt: 'BINT — Saudi beauty social media campaign by THE AD COMPANY.',
      },
      {
        src: socialLoe,
        alt: 'LOE Naturals — Brand & packaging social media project by THE AD COMPANY.',
      },
    ],
    footerCard: {
      thumb: socialEpPerformance,
      thumbAlt: 'EP Packaging project',
      prefix: 'NEW · ',
      highlight: 'EP',
      subtitle: 'SOCIAL SET ↗',
      metaLeft: ['Latest work', 'by The Ad Co.', '2026'],
      metaRight: ['Packaging', 'campaign series'],
    },
  },
];

export function getServiceBySlug(slug?: string): GlassServiceItem {
  const clean = (slug || '').replace(/\.html$/i, '').toLowerCase();
  return GLASS_SERVICES.find((s) => s.slug === clean) ?? GLASS_SERVICES[0];
}
