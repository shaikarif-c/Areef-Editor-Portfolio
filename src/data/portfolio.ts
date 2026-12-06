export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'Short-Form' | 'Long-Form' | 'Motion Design';
  platformLabel: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  tools: string[];
  deliverable: string;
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
  avatarUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAeEMTZhyP22EiL4IOeNCRWjHK050LQI9FUOOdpFiDtQ_uDHC1Xf_24Y_dT1KOd252_YjJn9tW2aoG6obHhd711kSTJwDm033tJCYan7RuKUYE136HHTYwan_8shE-WbflUbKdrP74Pidz4oc9DL8hk5kevK1uOe_s-U32956A2QklEdwv0wL58ny7JCU01WvHW97O6j86vj5KpZ1hTjjqQj8qLb0IlLLJ2eEaHYxI3eWxfR6SQjX1bcg',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDFHZovwv7gpXjwCoY_J631wmDX4Wz_mRXlkxOQQGx_6zU2YRJXFTG0dMQ68Xfr5OCw3eRUrdeqipmAanhw210i2aFGW4z95_nrBVs2KVgrtskXHCSHIMD3nB4cSGTLyqBCXutWYG7ZTfRaWoGdHTvczu9RQYwCEW6rmV0cUqUpkxf_U48dAphO9yYFWPP2-pxv43e1CKphvggxvjh8CKt5aASqFFSskMbTu9ruyVwp1v3oZJA99vxdzA',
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
  {
    id: 'kinetic-brand-hooks',
    title: 'Kinetic Brand Hooks',
    subtitle: 'Short-Form Hooks & Retention Cuts',
    category: 'Short-Form',
    platformLabel: 'YouTube (@aq.graphix)',
    href: 'https://www.youtube.com/@aq.graphix',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDbb8bITZ2BBLSVbMFP54CyGcJoC8WSGsnMi65WC_i4eF8eDCXyUV3aGAfXhReNL-wuu7eu4uwh9WCkRMaqtxePMT9SB3BpP7gGnKBqKObxKSURvPvqaN1Gzm1PzB2YLbnmoRCwddDNcwa39GSnTfKop3Pfb06TngBNMKiwlcZL_EwXf3yq0p9ldNxKh37m5QL-Vg4_SHTu-_tKBprtIvcUWds039CJUgZOvMzFXg-N6HGD0VtV2aT_lH02UM_1Bg',
    imageAlt: 'Short-form kinetic hooks and reel editing showcase',
    summary:
      'High-impact opening three seconds engineered with rhythmic match-cuts, dynamic typography, and punchy riser audio cues to maximize viewer retention across short-form feeds.',
    tools: ['After Effects', 'CapCut', 'Sound Design'],
    deliverable: 'Vertical Reels & YouTube Shorts',
  },
  {
    id: 'cinematic-narrative-cut',
    title: 'Cinematic Narrative Cut',
    subtitle: 'Long-Form Pacing & Color Grading',
    category: 'Long-Form',
    platformLabel: 'YouTube (@aq.graphix)',
    href: 'https://www.youtube.com/@aq.graphix',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBepR2oSf44Cf81HbATQe-mbzggPpdCFDgjf9YcuUH_d3SmXnuR0sVNKj3tn2zhsBTzlpfJdaFPhOmUHa0kymC8tQvkoZIHffK3L7rNUfOwa1hWeLiOjYMnt1uzme6OblN0qZUOz40eReV7GHCQ2vlpZZTDtfLIQy7WljGPVcuKFUlz5rpakhNyurMF45er6xLwnLhxg6dOZ-5rp0lfbr6OAXtPZtDPOYUGCwkSMA46OCQ95uLtlFQbelucz88',
    imageAlt: 'Long-form cinematic narrative and color grading frame',
    summary:
      'Story-driven long-form timeline built around deliberate breathing room, custom filmic LUT balance, and seamless J/L audio bridges that carry emotional momentum.',
    tools: ['After Effects', 'Color Grading', 'Look Dev'],
    deliverable: '16:9 YouTube Feature Edit',
  },
  {
    id: '3d-motion-title-sequence',
    title: '3D Motion Title Sequence',
    subtitle: 'After Effects & Motion Design',
    category: 'Motion Design',
    platformLabel: 'Instagram (@aq.graphix)',
    href: 'https://www.instagram.com/aq.graphix/',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDI_kvq9eCxjfmdzDAhhBNhtDm2JYVxZmAcNfuy0GSQ_JhttdHuULjQAUu0qnvDdsz0UZvkRuofQn1mKXZl1DAUL1LKUs4lgvojhVV3rPcizMULOXajgOoD32gt9XqAB_3PpMC6boZwfTkuvWXdaIZOJSVOdNCik8aSBMLq4TSeDLv8hCPy_RFCsh4mHSSSYQfcDZYJaIHqRtk75sx_wa6S1I4nM54Yc1HUDtvas-2470VMk7Rnp_E1rzw-S02qHw',
    imageAlt: '3D motion graphics and After Effects visual sequence',
    summary:
      'Layered 3D camera choreography, custom graph-editor easing curves, and tactile lighting passes designed to elevate brand intros and title cards.',
    tools: ['After Effects', 'Alight Motion', 'Photoshop'],
    deliverable: 'Motion Identity & Title Package',
  },
  {
    id: 'high-retention-creator-reel',
    title: 'High-Retention Creator Reel',
    subtitle: 'Speed Ramps & Sound Design',
    category: 'Short-Form',
    platformLabel: 'Instagram (@aq.graphix)',
    href: 'https://www.instagram.com/aq.graphix/',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDcXl8lQuZIarfkTm_rgceuJ725fQ-naOZagMyOBAsP8gM1kUu8IBp3rBnyse8trxuZpDRh2WvsCsayfGNYnG3v4Oz70JauCLaBYKMvQe0OOLKlOwsivvSArDdl3ZkpoKLXDRZQxrve0QL0uh8yytMcB4WW55V0IdD0PnGL_B7cLXBsJd3TmSRSxE1Jv3hjEi8esn-0Tu-nX8azuBl9E0q26PZDP-xlYEllSLTibHOAMKG7LibdIAHr4c5xvQ',
    imageAlt: 'High-energy automotive and lifestyle reel edit',
    summary:
      'Beat-synced velocity curves, optical flow speed ramps, and layered foley sound design tuned for high replay value on creator channels.',
    tools: ['CapCut', 'Alight Motion', 'Sound Design'],
    deliverable: 'Creator Promo Reel',
  },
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
