import aboutPortraitImg from '../assets/images/about-portrait.jpg';
import client1Img from '../assets/images/client-1.jpg';
import client2Img from '../assets/images/client-2.jpg';
import client3Img from '../assets/images/client-3.jpg';
import client4Img from '../assets/images/client-4.jpg';
import client5Img from '../assets/images/client-5.jpg';
import heroAvatarImg from '../assets/images/hero-avatar.png';

export type WorkCategory =
  | 'Personal Branding'
  | 'Brand Promos'
  | 'Cinematic Edits'
  | 'Motion Graphics'
  | 'Documentary Videos';

export const WORK_CATEGORIES: readonly WorkCategory[] = [
  'Personal Branding',
  'Brand Promos',
  'Cinematic Edits',
  'Motion Graphics',
  'Documentary Videos',
];

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: WorkCategory;
  platformLabel: string;
  driveFileId: string;
  embedUrl: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  tools: string[];
  deliverable: string;
}

interface DriveProjectInput {
  id: string;
  title: string;
  subtitle: string;
  category: WorkCategory;
  driveFileId: string;
  imageAlt: string;
  summary: string;
  tools: string[];
  deliverable: string;
}

function createDriveProject(input: DriveProjectInput): PortfolioProject {
  const {driveFileId, ...rest} = input;
  return {
    ...rest,
    driveFileId,
    platformLabel: 'Google Drive',
    embedUrl: `https://drive.google.com/file/d/${driveFileId}/preview`,
    href: `https://drive.google.com/file/d/${driveFileId}/view`,
    imageUrl: `https://lh3.googleusercontent.com/d/${driveFileId}=w1200`,
  };
}

export interface ToolkitSoftware {
  id: string;
  name: string;
  badgeType: 'monogram' | 'icon';
  badgeValue: string;
  accentStyle: 'primary' | 'neutral';
  description: string;
}

export interface CapabilityCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  variant: 'crimson' | 'dark';
  tiltClass: string;
  tags: string[];
  relatedSoftwareIds: string[];
}

export interface ClientReview {
  id: string;
  name: string;
  role: string;
  category: WorkCategory;
  rating: number;
  quote: string;
  initials: string;
  avatarUrl: string;
}

export const PROFILE = {
  name: 'Shaik Areef',
  roleShort: 'Motion Graphics Specialist',
  roleFull: 'Video Editor & Motion Graphics Specialist',
  rolePipe: 'Video Editor | Motion Graphics Specialist',
  bioLead:
    "Curious and passionate, I'm a video editor focused on creating clean, engaging content that holds attention.",
  bioDetail:
    "I shape raw footage into smooth, engaging visuals, bringing stories to life through expert pacing, color grading, and timing. Whether it's a fast-paced short-form hook or a cohesive long-form narrative, every cut serves the story.",
  quote:
    '“I shape raw footage into smooth, engaging visuals, bringing stories to life through expert pacing, color grading, and timing.”',
  avatarUrl: heroAvatarImg,
  portraitUrl: aboutPortraitImg,
  whatsappUrl: 'https://wa.me/918309355948',
  telUrl: 'tel:+918309355948',
  phoneDisplay: '+91 8309355948',
  email: 'shaikareef2005@gmail.com',
  youtubeUrl: 'https://www.youtube.com/@aq.graphix',
  instagramUrl: 'https://www.instagram.com/aq.graphix/',
  education: {
    institution: 'Santhiram Engineering College',
    degree: 'B.Tech / Professional Degree',
    period: '2026 - Present',
    summary:
      'Specializing in technical domains, coupling core analytical foundations with creative design & video output.',
  },
  languages: ['English', 'Hindi', 'Telugu', 'Urdu'],
};

export const STRIP_TOOLS = [
  'Photoshop',
  'After Effects',
  'CapCut',
  'Canva',
  'Alight Motion',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  createDriveProject({
    id: 'saas-motion-explainer',
    title: 'SaaS Motion Graphics Edit',
    subtitle: 'Motion Graphics · UI & Kinetic Type',
    category: 'Motion Graphics',
    driveFileId: '1bjcqikqF2dwOIs-7C9RllwRsmhgspNgf',
    imageAlt: 'SaaS motion graphics video edit preview frame',
    summary:
      'Custom keyframed UI animations, smooth graph-editor easing curves, and clean typographic hierarchy crafted to communicate a SaaS product clearly and dynamically.',
    tools: ['After Effects', 'Alight Motion', 'Photoshop'],
    deliverable: 'Motion Graphics Showcase',
  }),
  createDriveProject({
    id: 'big-bang-theory-documentary',
    title: 'Big Bang Theory Documentary',
    subtitle: 'Documentary Videos · Narrative Pacing',
    category: 'Documentary Videos',
    driveFileId: '1MCmuEBgdz6LbQQkE3vz8d1XZ75VxJXVv',
    imageAlt: 'Big Bang Theory documentary style video edit preview frame',
    summary:
      'Narrative documentary edit weaving archival visuals, atmospheric soundscapes, and deliberate J/L audio bridges to sustain viewer curiosity across a deeper story arc.',
    tools: ['After Effects', 'CapCut', 'Look Dev'],
    deliverable: 'Documentary Feature Edit',
  }),
  createDriveProject({
    id: 'two-oceans-documentary',
    title: 'Two Oceans Documentary',
    subtitle: 'Documentary Videos · Visual Storytelling',
    category: 'Documentary Videos',
    driveFileId: '1BYF184h7LjakoKBq2nxg46g4Y-Ri8isk',
    imageAlt: 'Two Oceans documentary video edit preview frame',
    summary:
      'Cinematic documentary storytelling combining immersive ocean imagery, balanced color grading, and measured voiceover pacing for maximum narrative impact.',
    tools: ['CapCut', 'Color Grading', 'Sound Design'],
    deliverable: 'Documentary Storytelling Edit',
  }),
  createDriveProject({
    id: 'deepraj-pickles-promo',
    title: 'Deepraj Pickles Promo',
    subtitle: 'Brand Promos · Commercial Cut',
    category: 'Brand Promos',
    driveFileId: '1yxtg_eW7fCIYMdFH9hY-_7Hkk0Y23En7',
    imageAlt: 'Deepraj Pickles brand promotional video preview frame',
    summary:
      'Appetite-driven brand promo balancing vibrant color grading, rhythmic product reveals, and crisp graphic overlays to showcase the Deepraj Pickles brand.',
    tools: ['After Effects', 'CapCut', 'Color Grading'],
    deliverable: 'Brand Promotional Video',
  }),
  createDriveProject({
    id: 'product-light-brand',
    title: 'Product Light Showcase',
    subtitle: 'Personal Branding · Visual Storytelling',
    category: 'Personal Branding',
    driveFileId: '1OQrkg159qW9bqTJxpL1VMWQlBCkm_4sD',
    imageAlt: 'Product lighting personal branding video edit preview frame',
    summary:
      'Creator-focused storytelling edit highlighting studio lighting setups with tight rhythmic cuts, clean visual callouts, and smooth motion transitions that keep viewers engaged.',
    tools: ['After Effects', 'CapCut', 'Color Grading'],
    deliverable: 'Personal Branding Short',
  }),
  createDriveProject({
    id: 'digital-marketing-brand',
    title: 'Digital Marketing Edit',
    subtitle: 'Personal Branding · Retention Cuts',
    category: 'Personal Branding',
    driveFileId: '1mm1zMyY1h8zY4aHFTzTf5aDWmjB492qA',
    imageAlt: 'Digital marketing personal branding video edit preview frame',
    summary:
      'High-retention educational edit featuring dynamic text emphasis, screen-focused motion callouts, and crisp audio polish built for social feeds.',
    tools: ['CapCut', 'Alight Motion', 'Sound Design'],
    deliverable: 'Personal Branding Video',
  }),
  createDriveProject({
    id: 'stainless-steel-cinematic',
    title: 'Stainless Steel Cinematic',
    subtitle: 'Cinematic Edits · Speed Ramps & Look Dev',
    category: 'Cinematic Edits',
    driveFileId: '1P7-_M_OVVq7irEr0AYAPTyJUGXZaVvJO',
    imageAlt: 'Stainless steel cinematic video edit preview frame',
    summary:
      'Atmospheric cinematic edit driven by smooth speed ramps, metallic highlight grading, and layered foley sound design that elevates industrial visuals into a sleek showcase.',
    tools: ['After Effects', 'Color Grading', 'Sound Design'],
    deliverable: 'Cinematic Showcase Edit',
  }),
  createDriveProject({
    id: 'flood-restoration-promo',
    title: 'Flood Restoration Promo',
    subtitle: 'Brand Promos · Service Spotlight',
    category: 'Brand Promos',
    driveFileId: '1fMwVSuQAwwI2DsPjAYw_Q47wqbBht9UG',
    imageAlt: 'Flood restoration service promo video preview frame',
    summary:
      'Fast-paced service promo structured around clear problem-solution pacing, bold on-screen messaging, and clean audio mixing to drive client inquiries.',
    tools: ['CapCut', 'Photoshop', 'Sound Design'],
    deliverable: 'Commercial Service Promo',
  }),
  createDriveProject({
    id: 'realtor-personal-brand',
    title: 'Realtor Personal Brand',
    subtitle: 'Personal Branding · Hook & Pacing',
    category: 'Personal Branding',
    driveFileId: '1A46yKw60qy4Xh6bsi48_BNP2VH2ma9wW',
    imageAlt: 'Realtor personal branding video edit preview frame',
    summary:
      'Clean talking-head pacing paired with crisp kinetic captions, punchy B-roll cutaways, and subtle sound effects tailored to build authority and trust for a real estate personal brand.',
    tools: ['CapCut', 'After Effects', 'Sound Design'],
    deliverable: 'Personal Branding Reel',
  }),
];

export const TOOLKIT_SOFTWARE: ToolkitSoftware[] = [
  {
    id: 'photoshop',
    name: 'Photoshop',
    badgeType: 'monogram',
    badgeValue: 'Ps',
    accentStyle: 'primary',
    description: 'High-CTR thumbnails, compositing plates, and custom graphic assets.',
  },
  {
    id: 'after-effects',
    name: 'After Effects',
    badgeType: 'monogram',
    badgeValue: 'Ae',
    accentStyle: 'primary',
    description: 'Keyframed motion graphics, 3D camera moves, and visual effects.',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    badgeType: 'icon',
    badgeValue: 'content_cut',
    accentStyle: 'neutral',
    description: 'Rapid short-form assembly, rhythmic retention cuts, and captions.',
  },
  {
    id: 'canva',
    name: 'Canva',
    badgeType: 'monogram',
    badgeValue: 'C',
    accentStyle: 'primary',
    description: 'Clean brand layout templates and rapid social graphic iteration.',
  },
  {
    id: 'alight-motion',
    name: 'Alight Motion',
    badgeType: 'icon',
    badgeValue: 'animation',
    accentStyle: 'neutral',
    description: 'Precision mobile velocity curves, shake presets, and kinetic type.',
  },
];

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    description:
      'Dynamic keyframes, kinetic typography, and custom visual effects that bring energy and clarity to every frame.',
    icon: 'movie_edit',
    variant: 'crimson',
    tiltClass: 'md:-rotate-3',
    tags: ['After Effects', 'Alight Motion', 'Kinetic Type'],
    relatedSoftwareIds: ['after-effects', 'alight-motion'],
  },
  {
    id: 'short-form-hooks',
    title: 'Short-Form Hooks & Pacing',
    description:
      'Scroll-stopping openings, tight rhythmic cuts, and retention-focused storytelling built for Reels, Shorts, and TikTok.',
    icon: 'bolt',
    variant: 'dark',
    tiltClass: 'md:rotate-2',
    tags: ['CapCut', 'Retention Cuts', 'Sound Design'],
    relatedSoftwareIds: ['capcut', 'alight-motion'],
  },
  {
    id: 'color-grading',
    title: 'Color Grading & Timing',
    description:
      'Cinematic LUTs, mood-driven color balance, and seamless long-form narrative pacing that keeps viewers locked in.',
    icon: 'palette',
    variant: 'crimson',
    tiltClass: 'md:-rotate-2',
    tags: ['Color Grading', 'Long-Form Cuts', 'Look Dev'],
    relatedSoftwareIds: ['after-effects', 'capcut'],
  },
  {
    id: 'thumbnails-design',
    title: 'Thumbnails & Visual Design',
    description:
      'High-CTR YouTube thumbnails, clean layouts, and custom graphic overlays crafted to earn attention on any feed.',
    icon: 'brush',
    variant: 'dark',
    tiltClass: 'md:rotate-2',
    tags: ['Photoshop', 'Canva', 'Thumbnails'],
    relatedSoftwareIds: ['photoshop', 'canva'],
  },
];

export const CLIENT_BADGE_PHOTOS: readonly string[] = [
  client1Img,
  client2Img,
  client3Img,
  client4Img,
  client5Img,
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'review-saas-motion',
    name: 'Rohan Mehta',
    role: 'SaaS Founder',
    category: 'Motion Graphics',
    rating: 5,
    quote:
      'Areef turned our product walkthrough into a crisp motion graphics edit. Clean easing, sharp typography, and instant visual clarity.',
    initials: 'RM',
    avatarUrl: client1Img,
  },
  {
    id: 'review-personal-brand',
    name: 'Karthik Reddy',
    role: 'Real Estate Advisor',
    category: 'Personal Branding',
    rating: 5,
    quote:
      'My short-form reels finally hold attention past the first three seconds. His pacing, captions, and sound design elevated my brand.',
    initials: 'KR',
    avatarUrl: client2Img,
  },
  {
    id: 'review-brand-promo',
    name: 'Ananya Verma',
    role: 'D2C Brand Owner',
    category: 'Brand Promos',
    rating: 5,
    quote:
      'Fast turnaround and zero back-and-forth. He nailed the color grade, speed ramps, and audio rhythm for our promo on the first cut.',
    initials: 'AV',
    avatarUrl: client3Img,
  },
];
