import { PortfolioItem, Testimonial, PricingPlan, BlogPost, FAQItem } from './types';

export const SERVICES_LIST = {
  video: [
    { name: 'YouTube Videos', desc: 'Engaging, fast-paced edits with high retention rate.' },
    { name: 'Shorts/Reels', desc: 'Snappy vertical videos with trending captions, emojis, and sound design.' },
    { name: 'Podcasts', desc: 'Multi-cam sync, audio enhancement, noise reduction, and clip extractions.' },
    { name: 'Documentary', desc: 'Cinematic storytelling, custom color grading, soundscapes, and pacing.' },
    { name: 'Islamic Content', desc: 'Respectful and elegant video creation with premium Nasheed sync & Arabic subtitle design.' },
    { name: 'Wedding', desc: 'Ultra-romantic, slow-motion color graded memories with cinematic flow.' },
    { name: 'Corporate & Ads', desc: 'Clean, corporate explainers, promotions, and high-converting product ads.' },
    { name: 'Motion Graphics', desc: 'Dynamic titles, lower thirds, callouts, and 2D animations.' }
  ],
  web: [
    { name: 'Business & SaaS Website', desc: 'Modern landing pages and corporate sites built for conversion.' },
    { name: 'Portfolio Website', desc: 'Luxury, fluid portfolio pages to show off your creative talent.' },
    { name: 'E-Commerce Website', desc: 'Fully optimized digital storefronts with checkout capability.' },
    { name: 'Custom Dashboards', desc: 'Interactive, data-rich admin panels and client interfaces.' },
    { name: 'Mobile Responsive', desc: 'Seamless viewports on mobile, tablet, and desktop.' },
    { name: 'SEO & Performance', desc: 'Guaranteed 95+ Lighthouse score for search index dominance.' }
  ],
  design: [
    { name: 'Premium Logos', desc: 'Vector logos that define and elevate your modern brand.' },
    { name: 'Clickable Thumbnails', desc: 'A/B tested, high contrast YouTube thumbnails that boost CTR.' },
    { name: 'Social Media Kit', desc: 'Cohesive Instagram, LinkedIn, and Twitter graphics.' },
    { name: 'Brand Guidelines', desc: 'Font hierarchies, typography standards, and luxury color sets.' }
  ]
};

export const PORTFOLIO_LIST: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'The Future of AI - Cinematic Mini-Documentary',
    category: 'youtube',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder embed link
    description: 'A deep-dive video exploring the impact of artificial intelligence on future workforces, crafted with premium stock footage, custom sound synthesis, and highly tuned pacing.',
    softwareUsed: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    duration: '12 mins',
    clientReview: {
      author: 'Alex Rivera (TechPulse)',
      rating: 5,
      text: 'MF Studio took our raw script and assets and turned them into a viral documentary. Pacing is absolutely flawless!',
      country: 'United States'
    }
  },
  {
    id: 'p2',
    title: 'Minimalist Desktop Workspace Tour - Instagram Reel',
    category: 'instagram-reels',
    thumbnailUrl: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Highly engaging vertical short video showcasing premium desk accessories. Leverages dynamic zoom-ins, fast speed ramps, and rhythmic beat cuts.',
    softwareUsed: ['Premiere Pro', 'CapCut Pro'],
    duration: '45 seconds',
    clientReview: {
      author: 'Sarah Chen (DeskStyle)',
      rating: 5,
      text: 'Our engagement tripled with this Reel. The fast cuts synced to the beat are perfect.',
      country: 'Singapore'
    }
  },
  {
    id: 'p3',
    title: 'The Mindset Podcast Ep. 42 (ft. James Clear)',
    category: 'podcast',
    thumbnailUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Professional multi-camera podcast editing. Audio balanced with voice enhancement algorithms, custom lower thirds, and short reel-ready highlight clips.',
    softwareUsed: ['Adobe Premiere Pro', 'Audition', 'After Effects'],
    duration: '58 mins',
    clientReview: {
      author: 'Marcus Brody',
      rating: 5,
      text: 'Crystal-clear audio, smooth multi-camera angle switches, and highly professional delivery.',
      country: 'United Kingdom'
    }
  },
  {
    id: 'p4',
    title: 'Surah Ar-Rahman - Spiritual Cinematic Quran Recitation',
    category: 'islamic',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Deeply emotional Quran recitation video featuring breathtaking aerial nature footage, professional typography transitions, and custom Arabic calligraphy overlays.',
    softwareUsed: ['Premiere Pro', 'DaVinci Resolve', 'Photoshop'],
    duration: '8 mins',
    clientReview: {
      author: 'Imran Al-Hasan',
      rating: 5,
      text: 'Mashallah, the video editing quality is outstanding. Beautiful calligraphy and transition choices.',
      country: 'Saudi Arabia'
    }
  },
  {
    id: 'p5',
    title: 'Solitude - Luxury Watch Commercial Video',
    category: 'ads',
    thumbnailUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'High-end watch commercial capturing light play and delicate mechanical motion. Features cinematic color grading and dramatic sub-bass sound design.',
    softwareUsed: ['DaVinci Resolve', 'After Effects', 'Cinema 4D'],
    duration: '1 min',
    clientReview: {
      author: 'Elegance Timepieces',
      rating: 5,
      text: 'This video immediately positioned our brand in the ultra-luxury tier. Perfect execution.',
      country: 'Switzerland'
    }
  },
  {
    id: 'p6',
    title: 'SaaS Platform Corporate Explainer',
    category: 'corporate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'A smooth corporate video explaining complex software concepts using custom vector motion graphics, animated charts, and premium studio voiceover.',
    softwareUsed: ['After Effects', 'Illustrator', 'Premiere Pro'],
    duration: '2 mins 30s',
    clientReview: {
      author: 'Vortex Cloud Services',
      rating: 5,
      text: 'Explains our platform better than text ever could. Clear animations and clean presentation.',
      country: 'Germany'
    }
  },
  {
    id: 'p7',
    title: 'Zaher & Noora - Cinematic Wedding Highlights',
    category: 'wedding',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Breathtaking wedding highlights video with light leaks, slow-motion gimbal work, and rich, romantic audio-visual transition sequences.',
    softwareUsed: ['DaVinci Resolve Studio', 'Premiere Pro'],
    duration: '4 mins 15s',
    clientReview: {
      author: 'Noora & Zaher',
      rating: 5,
      text: 'We cried happy tears watching this. It is like an Oscar-nominated romance film. Thank you!',
      country: 'United Arab Emirates'
    }
  },
  {
    id: 'p8',
    title: 'Frame.io Concept - Creative Agency Hub UI/UX',
    category: 'website',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    videoUrl: '', // Website project, no video, open popup
    description: 'A high-performance interactive website layout with glassmorphic cards, custom WebGL animations, integrated file manager dashboard, and seamless dark UI.',
    softwareUsed: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion'],
    duration: '3 weeks',
    clientReview: {
      author: 'Aura Agency',
      rating: 5,
      text: 'Speed is amazing. Design is pixel-perfect and flows beautifully on mobile and desktop.',
      country: 'Canada'
    }
  }
];

export const TESTIMONIALS_LIST: Testimonial[] = [
  {
    id: 't1',
    name: 'Hamdan Al-Maktoum',
    rating: 5,
    text: 'Working with MF STUDIO has completely transformed our branding. Their video edits are unbelievably high-caliber, capturing the luxury aesthetic we represent.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    companyLogo: '⚜️',
    company: 'Al-Maktoum Holdings',
    country: 'United Arab Emirates'
  },
  {
    id: 't2',
    name: 'Jessica Vance',
    rating: 5,
    text: 'Their web development team is incredible. They rebuilt our portfolio in React with animations that feel like Apple. Our conversion rates climbed 40% in two weeks!',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    companyLogo: '⚡',
    company: 'Nexus Creative',
    country: 'United Kingdom'
  },
  {
    id: 't3',
    name: 'Zayn Malik',
    rating: 5,
    text: 'Mashallah, their work on our spiritual podcast edits and calligraphy styling was beautiful. Very creative pacing, responsive feedback, and quick turnaround.',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    companyLogo: '🕋',
    company: 'Nur Media Group',
    country: 'Malaysia'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'pr_basic',
    name: 'Basic',
    price: '$199',
    deliveryTime: '3 Days',
    revisions: '3 Revisions',
    videoLength: 'Up to 3 mins',
    motionGraphics: true,
    subtitles: true,
    thumbnail: false,
    sourceFile: false,
    prioritySupport: false,
    features: [
      'Professional Pacing & Edits',
      'Basic Sound Effects',
      'Standard Title Transitions',
      'Full HD 1080p Output',
      '3 Dedicated Revisions',
      'Aspect Ratio choice'
    ]
  },
  {
    id: 'pr_std',
    name: 'Standard',
    price: '$399',
    deliveryTime: '5 Days',
    revisions: 'Unlimited Revisions',
    videoLength: 'Up to 10 mins',
    motionGraphics: true,
    subtitles: true,
    thumbnail: true,
    sourceFile: true,
    prioritySupport: false,
    features: [
      'Cinematic Color Grading',
      'Advanced Sound Design & SFX',
      'Custom Motion Graphics titles',
      'Full HD / 2K Output Resolution',
      'Free Clickable Thumbnail',
      'Editable Premiere/Resolve Source File',
      'Unlimited Revisions'
    ]
  },
  {
    id: 'pr_prem',
    name: 'Premium',
    price: '$799',
    deliveryTime: '7 Days',
    revisions: 'Unlimited Revisions',
    videoLength: 'Up to 30 mins',
    motionGraphics: true,
    subtitles: true,
    thumbnail: true,
    sourceFile: true,
    prioritySupport: true,
    features: [
      'Premium Storytelling & Pacing',
      'Elite DaVinci Resolve Color Grading',
      'Complex After Effects 2D Animations',
      'High-Fidelity 4K Output Resolution',
      'Auto Speaker Captioning & Typography',
      'Express Delivery available',
      '1-on-1 Creative Direction Call (Zoom)',
      '24/7 VIP Support Desk'
    ]
  },
  {
    id: 'pr_ent',
    name: 'Enterprise',
    price: 'Custom',
    deliveryTime: 'Flexible',
    revisions: 'Unlimited Revisions',
    videoLength: 'Any Length',
    motionGraphics: true,
    subtitles: true,
    thumbnail: true,
    sourceFile: true,
    prioritySupport: true,
    features: [
      'Monthly Retainer Video Production',
      'Full SaaS App Web Dev (React & backend)',
      'Dedicated Creative Video Editor',
      'Unlimited Graphic Design (Thumbnails/Posters)',
      'Brand Stylekit & Assets Vault',
      'Private Slack / Discord Workspace Channel',
      'Weekly Analytics & CTR Strategy Reviews',
      'Premium Google Drive / Dropbox Archive'
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'How to Hook Viewers in the First 3 Seconds of a Short',
    category: 'Content Creation',
    summary: 'The battle for attention spans is won in the first 3 seconds. Here is the ultimate playbook to increase completion rates on Reels, YouTube Shorts, and TikTok.',
    content: `In modern social media branding, user retention is the primary metric algorithms look for. If viewers scroll away in the first 3 seconds, your video will not be pushed to wider audiences.

### 1. The Visual Hook
Never start with "Hey guys, welcome back to my channel." Instead, start with a highly dramatic visual action or high-contrast caption that sets up an open loop. Use tight, punchy frames.

### 2. The Text Overlay Hook
Use dynamic typographic subtitles right at the top of the frame. Questions like "Why is this $100 watch outselling Rolex?" create immediate curiosity.

### 3. Sound Design Layering
A subtle "whoosh", "swoosh", or digital typewriter sound effect layered beneath the first frame transition triggers cognitive curiosity and focuses auditory attention immediately.

### 4. Pacing Transitions
Cut every 1.5 to 2 seconds. In vertical formats, static frames feel dead. Use subtle scale adjustments (zooming in 5% or out) to keep the video alive.`,
    imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format&fit=crop&q=80',
    date: 'July 5, 2026',
    readTime: '4 mins read',
    views: 1240,
    likes: 382
  },
  {
    id: 'b2',
    title: 'DaVinci Resolve vs Premiere Pro in 2026: The Ultimate Choice',
    category: 'Video Editing',
    summary: 'An objective, technical comparison of the two leading video editing software platforms. Find out which fits your creative pipeline best.',
    content: `As an editor, choosing between DaVinci Resolve and Adobe Premiere Pro is a massive workflow decision. Let's break down how they stack up in 2026:

### DaVinci Resolve: The Color & Stability King
Resolve has evolved from a standalone color grading tool to a world-class non-linear editor.
* **Pros**: Incomparable node-based color grading, rock-solid stability (rarely crashes), Fairlight audio page is deeply robust, and it is a single-purchase application.
* **Cons**: Steeper learning curve for Fusion (compositing) and slightly less intuitive timeline trim controls for fast social media montages.

### Premiere Pro: The Industry Dynamic Hub
Premiere remains the industry standard, especially for fast collaborative teams.
* **Pros**: Incredible native dynamic link with Adobe After Effects, massive marketplace of pre-made templates, and highly refined text-based transcript editing.
* **Cons**: Subscription pricing is expensive, and stability remains lower than DaVinci under heavy graphics load.

### Our Verdict
At MF STUDIO, we use **DaVinci Resolve** for ultimate cinematic grading, and **Premiere Pro** for fast-turnaround dynamic social videos.`,
    imageUrl: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&auto=format&fit=crop&q=80',
    date: 'June 28, 2026',
    readTime: '6 mins read',
    views: 940,
    likes: 215
  },
  {
    id: 'b3',
    title: 'Why Premium Web Performance Drives High Client Trust',
    category: 'Website Development',
    summary: 'A fast, pixel-perfect website is your strongest sales representative. Discover how 100ms loading differences directly scale business revenue.',
    content: `When prospective high-paying clients click your portfolio, they form an opinion of your brand in less than 50 milliseconds.

### Speed as a Luxury Indicator
Luxury brands like Apple, Cartier, and Stripe never let their sites stutter. A slow, heavy, layout-shifting website signals lack of attention to detail and immediately degrades trust.

### Technical Metrics That Matter:
1. **LCP (Largest Contentful Paint)**: Should be under 1.2s on high-speed internet.
2. **FID (First Input Delay)**: Interactive components should feel instantaneous (under 50ms).
3. **Typography Scaling**: Seamless fonts prevent flashing of unstyled text.

### The Conversion Multiplier
Fast performance keeps prospects on your portfolio longer, guiding them to book projects. By building our portfolios on custom React architectures, MF Studio guarantees Lighthouse performance scores of 95+.`,
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80',
    date: 'June 15, 2026',
    readTime: '5 mins read',
    views: 1105,
    likes: 289
  }
];

export const BRAND_FAQS: FAQItem[] = [
  {
    question: 'What is the standard turnaround time for a video project?',
    answer: 'Standard YouTube video and commercial edits are delivered in 3 to 5 business days. Vertical Reels/Shorts are typically turned around in 24 to 48 hours depending on volume.'
  },
  {
    question: 'Do you offer custom web development or just templates?',
    answer: 'We build 100% custom websites from scratch using Vite, React, and Tailwind CSS. We do not use slow templates. Everything is bespoke, ultra-fast, and fully optimized for conversions.'
  },
  {
    question: 'How do unlimited revisions work?',
    answer: 'Under our Standard, Premium, and Enterprise plans, you can request as many adjustments as needed to the current project scope until you are 100% satisfied. Revisions are usually completed within 24 hours.'
  },
  {
    question: 'How do I upload large raw footage files?',
    answer: 'Once you submit your order, you can paste your Google Drive, Dropbox, or Frame.io links directly into the order form. You can also upload assets up to 500MB directly to our secure portal storage.'
  }
];
