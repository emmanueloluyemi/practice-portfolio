export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  formValue: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  kicker: string;
  yearOrStatus: string;
  isProtected?: boolean;
  description: string;
  tags: string[];
  ctaLabel: string;
  variant: 'crimson' | 'inverse' | 'obsidian';
  image: string;
  imageAlt: string;
  challenge: string;
  execution: string;
  metrics: { label: string; value: string }[];
  recommendedService: string;
}

export interface StatItem {
  value: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface ProcessPhase {
  number: string;
  phaseLabel: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FOUNDER_IMAGE = '/src/assets/images/founder_portrait_1795740587385.jpg';

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'branding',
    number: '01',
    title: 'Branding & Graphic Design',
    subtitle: 'Identity · Typography · Assets',
    description:
      'Complete brand architectures engineered to stand out in saturated digital spaces. We build tactile visual identities, bespoke editorial type treatments, scalable packaging, and comprehensive multi-channel design guidelines.',
    deliverables: ['Logo Systems', 'Visual Guidelines', 'Custom Illustration', 'Print & Editorial'],
    image: '/src/assets/images/service_branding_1795740587482.jpg',
    imageAlt:
      'Minimalist dark brand identity mockups featuring embossed silver and crimson foil typography on matte black textured paper cards',
    formValue: 'brand',
  },
  {
    id: 'web-dev',
    number: '02',
    title: 'Web Design & Development',
    subtitle: 'Next.js · Webflow · GSAP',
    description:
      'We craft fluid digital interfaces that combine sub-second page speeds with gallery-grade micro-interactions. Production-ready React/Next.js architectures, dynamic Webflow enterprise builds, and custom headless CMS engines.',
    deliverables: ['Next.js & React', 'Webflow Development', 'Dynamic CMS', 'Speed & SEO 100/100'],
    image: '/src/assets/images/service_web_dev_1795740589347.jpg',
    imageAlt:
      'High-performance dark mode website UI layout displayed on a sleek matte black glass tablet on charcoal slate',
    formValue: 'web',
  },
  {
    id: 'ai-video',
    number: '03',
    title: 'AI Video & Animation',
    subtitle: 'Runway · Seedance · Motion',
    description:
      'Pioneering AI generation pipelines combined with classic motion design. We produce cinematic product teasers, 3D abstract simulations, and high-retention brand campaign reels using state-of-the-art generative models.',
    deliverables: ['AI Generative Video', '3D Motion Direction', 'Title Sequences', 'Cinematic Color Grading'],
    image: '/src/assets/images/service_ai_video_1795740588502.jpg',
    imageAlt:
      'Abstract 3D sculptural fluid ribbon waves in deep crimson and obsidian liquid metal with dramatic studio lighting',
    formValue: 'video',
  },
  {
    id: 'social',
    number: '04',
    title: 'Social Media & Digital Marketing',
    subtitle: 'Distribution · Growth · Ads',
    description:
      'Strategic digital rollouts and social channel infrastructure. From high-converting Klaviyo email architectures to full-funnel paid media creatives and community momentum building.',
    deliverables: ['Klaviyo Retention', 'Campaign Strategy', 'Ad Visual Suites', 'Editorial Scheduling'],
    image: '/src/assets/images/service_social_marketing_1795740588484.jpg',
    imageAlt:
      'Editorial luxury brand campaign moodboard prints arranged asymmetrically on a dark charcoal studio table',
    formValue: 'social',
  },
  {
    id: 'content',
    number: '05',
    title: 'Content Creation',
    subtitle: 'Editorial · Video · Copy',
    description:
      'High-engagement short-form video, executive copy narratives, and editorial thought leadership content tuned to captivate discerning audiences.',
    deliverables: ['Short-Form Video (Reels/TikTok)', 'Brand Voice & Copy', 'Product Spotlights'],
    image: '/src/assets/images/service_content_creation_1795740589936.jpg',
    imageAlt:
      'Cinema camera field monitor in a dark editing suite displaying color-graded vertical film frames and waveform scopes',
    formValue: 'content',
  },
  {
    id: 'custom-rd',
    number: '06',
    title: 'Something Else?',
    subtitle: 'Bespoke · Custom R&D',
    description:
      'Unconventional digital installations, WebGL prototypes, interactive pitch tools, or full-scale creative advisory for founders entering funding rounds.',
    deliverables: ['Interactive 3D Pitch Decks', 'Custom Creative R&D', 'Design Advisory'],
    image: '/src/assets/images/service_custom_rd_1795740589157.jpg',
    imageAlt:
      'Experimental architectural 3D wireframe sphere structure interacting with crimson light beams inside a dark gallery',
    formValue: 'other',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kinetic-luxury',
    title: 'KINETIC LUXURY',
    kicker: 'Studio Concept',
    yearOrStatus: '/ 2024',
    description:
      'Cinematic visual identity and AI-powered product motion reel engineered for a high-end avant-garde chronometer brand.',
    tags: ['AI Video Direction', 'Motion Identity', '3D Chronograph Visuals'],
    ctaLabel: 'Request Case Breakdown',
    variant: 'crimson',
    image: '/src/assets/images/case_kinetic_luxury_1795740589563.jpg',
    imageAlt:
      'High-luxury mechanical titanium skeleton wristwatch with ruby-red jewel bearings floating against a dark crimson studio backdrop',
    challenge:
      'Traditional horology campaigns rely on slow studio macro shoots with six-figure budgets and multi-month lead times. The brief demanded an avant-garde launch reel with photorealistic mechanical fidelity in 14 days.',
    execution:
      'We combined custom CAD keyframe lighting passes with controlled generative motion interpolation, bespoke sound design, and an interactive digital lookbook tailored for private collector previews.',
    metrics: [
      { label: 'Production Turnaround', value: '14 Days' },
      { label: 'Collector Waitlist Lift', value: '+3.4x' },
      { label: 'Frame Resolution', value: '4K / 60fps' },
    ],
    recommendedService: 'video',
  },
  {
    id: 'aura-fintech',
    title: 'AURA FINTECH',
    kicker: 'Protected Under NDA',
    yearOrStatus: '/ Available on Request',
    isProtected: true,
    description:
      'Full-stack website overhaul and design system architecture for an institutional liquidity protocol. Sub-400ms load benchmarks.',
    tags: ['Next.js Framework', 'Institutional UI', 'Design System'],
    ctaLabel: 'Request Protected Access',
    variant: 'inverse',
    image: '/src/assets/images/case_aura_fintech_1795740590043.jpg',
    imageAlt:
      'Ultra-minimalist modern institutional fintech dashboard interface rendered on a matte black laptop in bright studio lighting',
    challenge:
      'Institutional liquidity partners struggled with fragmented documentation and sluggish legacy web dashboards that eroded confidence during technical due diligence.',
    execution:
      'Architected a modular Next.js web application and unified Figma-to-code token system featuring real-time telemetry tables, strict typographic hierarchy, and edge-cached global delivery.',
    metrics: [
      { label: 'Median Page Load', value: '340 ms' },
      { label: 'Enterprise Demo Bookings', value: '+148%' },
      { label: 'Lighthouse Performance', value: '100 / 100' },
    ],
    recommendedService: 'web',
  },
  {
    id: 'neo-archive',
    title: 'NEO ARCHIVE',
    kicker: 'Studio Concept',
    yearOrStatus: '/ 2024',
    description:
      'Experimental 3D browser archive cataloging avant-garde industrial artifacts with real-time WebGL shader deformation.',
    tags: ['Three.js / WebGL', 'Sound Architecture', 'Creative Engineering'],
    ctaLabel: 'View Experiment',
    variant: 'obsidian',
    image: '/src/assets/images/case_neo_archive_1795740590110.jpg',
    imageAlt:
      'Monochrome 3D sculptural installation with liquid chrome curves reflecting subtle crimson spotlights in a dark architectural gallery',
    challenge:
      'Digital museums and design archives often feel like flat spreadsheets. We set out to build a tactile spatial browser where industrial objects respond to cursor velocity and ambient acoustics.',
    execution:
      'Built custom GLSL displacement shaders paired with spatial Web Audio synthesis and instanced 3D geometry pipelines maintaining steady 60fps rendering across desktop and mobile GPUs.',
    metrics: [
      { label: 'Avg. Session Dwell', value: '4m 42s' },
      { label: 'Render Frame Rate', value: '60 fps' },
      { label: 'Cataloged Artifacts', value: '48 Objects' },
    ],
    recommendedService: 'other',
  },
];

export const CREDENTIAL_STATS: StatItem[] = [
  {
    value: '3+',
    title: 'Years of Craft',
    description: 'Continuous hands-on creative execution across identity, code, and motion.',
    highlight: true,
  },
  {
    value: '100%',
    title: 'Job Success',
    description: 'Top-Rated studio status on Upwork with perfect milestone fulfillment.',
  },
  {
    value: '5.0 ★',
    title: 'Client Rating',
    description: 'Flawless review record from enterprise founders and international teams.',
    highlight: true,
  },
  {
    value: '< 24h',
    title: 'Initial Response',
    description: 'Guaranteed turn-around for proposals, project scoping, and calls.',
  },
];

export const MARQUEE_ROW_1 = [
  'Next.js 15',
  'React',
  'Webflow',
  'Figma Enterprise',
  'Three.js / WebGL',
  'GSAP Animation',
  'Tailwind CSS',
];

export const MARQUEE_ROW_2 = [
  'Seedance AI',
  'Higgsfield Studio',
  'CapCut Pro',
  'WordPress VIP',
  'Klaviyo Retention',
  'Runway Gen-3',
  'Midjourney v6',
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    number: '01',
    phaseLabel: 'Phase One',
    title: 'Discover',
    description:
      'Founder interview, market positioning audit, and target audience deconstruction to pinpoint the sharpest value proposition.',
  },
  {
    number: '02',
    phaseLabel: 'Phase Two',
    title: 'Plan',
    description:
      'Information architecture, low-fidelity user flow wireframes, tech stack selection, and fixed production timeline sign-off.',
  },
  {
    number: '03',
    phaseLabel: 'Phase Three',
    title: 'Design',
    description:
      'High-fidelity editorial layouts, typography pairings, color theories, and dynamic interactive Figma prototypes.',
  },
  {
    number: '04',
    phaseLabel: 'Phase Four',
    title: 'Build',
    description:
      'Clean semantic code implementation (Next.js / Webflow), WebGL integration, GSAP timeline choreography, and SEO optimization.',
  },
  {
    number: '05',
    phaseLabel: 'Phase Five',
    title: 'Launch',
    description:
      'Cross-device QA, DNS propagation, CDN caching configuration, and live launch event choreography.',
  },
  {
    number: '06',
    phaseLabel: 'Phase Six',
    title: 'Support',
    description:
      '30-day post-launch warranty, CMS handoff video training for your team, and iterative performance monitoring.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'team',
    question: 'Do you work alone or with a team?',
    answer:
      'I personally lead and architect every engagement as the creative director and lead developer. For larger enterprise requirements, I integrate verified senior specialists in 3D motion and backend engineering from our network in the UK and US. You will never deal with junior account managers.',
  },
  {
    id: 'platform',
    question: 'Which platform is best for my website?',
    answer:
      'If your marketing team requires complete autonomous visual editing without code, Webflow is our top recommendation. For high-performance SaaS applications with custom user portals or high-scale data routing, we build in Next.js/React. We choose based on your operational reality.',
  },
  {
    id: 'cost',
    question: 'How much does a project cost & how do we begin?',
    answer:
      'Every engagement is scoped with a clear, fixed price tailored to deliverables and timelines. We begin with a 20-minute discovery call or WhatsApp chat to define the scope, followed by an executive proposal within 24 hours. A 50% deposit secures your sprint slot.',
  },
  {
    id: 'call',
    question: 'Can we meet or hop on a call?',
    answer:
      'Yes, absolutely. We frequently hop on Google Meet or Zoom calls with clients across US, UK, and African time zones. You can also chat directly via WhatsApp for quick questions.',
  },
  {
    id: 'speed',
    question: 'How fast do you reply?',
    answer:
      'Our average initial response time across WhatsApp and email is under 2 hours during WAT business hours, and strictly within 24 hours worldwide.',
  },
];
