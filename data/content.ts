/** Brand slug used by the Work filters and /work?category= links */
export type CategorySlug = string;

export interface FeaturedCategory {
  slug: CategorySlug;
  title: string;
  label: string;
  subtitle: string;
  image: string;
  /** Three looping 9:16 clips shown side by side on wide screens; each has a .webp poster of the same name */
  frames: [string, string, string];
  alt: string;
  accentTint: string;
  clientRefs: string[];
}

export interface WorkItem {
  id: string;
  title: string;
  category: CategorySlug;
  categoryLabel: string;
  aspect: "landscape" | "portrait";
  image: string;
  alt: string;
  client: string;
  location: string;
  role: string;
  summary: string;
  cameraSpecs: string;
  instagramUrl?: string;
  videoUrl?: string;
  placeholderNote: string;
}

/**
 * Client-level case study shown in the Work popup for every video of that client.
 * Keyed by WorkItem.client. Clients without an entry fall back to the per-video details.
 */
export interface CaseStudy {
  /** Display name used in the heading, e.g. "SARVAA SWEETS" */
  name: string;
  subtitle: string;
  industry: string;
  production: string;
  year: string;
  brief: string;
  approach: string;
}

export interface MarqueeStill {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: CategorySlug;
}

export interface SkillItem {
  title: string;
  detail: string;
}

export interface GearItem {
  category: string;
  item: string;
  note: string;
}

export const siteContent = {
  brand: {
    name: "VARVIZ",
    fullName: "VARVIZ — Visual Production & Creative Studio",
    role: "Visual Production Studio",
    instagramHandle: "@varviz_",
    instagramUrl: "https://www.instagram.com/varviz_/",
    secondaryHandles: ["@varviz.frames", "@varviz.production"],
    location: "Erode & Coimbatore, Tamil Nadu, India",
    serviceRegion: "Tamil Nadu & Destination Commissions",
    copyrightYear: "2026",
  },

  seo: {
    title: "VARVIZ — Visual Production & Creative Studio | Erode & Coimbatore",
    description:
      "VARVIZ is a visual production and creative studio specializing in commercial brand films, automotive cinematography, weddings, music videos, fashion editorials, and high-retention digital content.",
    ogImage: "/assets/og-image.jpg",
  },

  navLinks: [
    { label: "Home", href: "/", bold: false },
    { label: "Work", href: "/work", bold: false },
    { label: "Services", href: "/#services", bold: false },
    { label: "Studio", href: "/about", bold: false },
    { label: "Process", href: "/process", bold: false },
    { label: "Grow With Us", href: "/contact", bold: true },
  ],

  hero: {
    wordmark: "VARVIZ",
    taglineLines: [
      "Determined to become the world's No.\u00a01 marketing and advertising agency",
    ],
    cta: { label: "Grow With Us", href: "/contact" },
    scrollCue: "Scroll to Explore",
    rightCue: "Featured Projects",
  },

  showreel: {
    eyebrow: "DIRECTOR'S CUT",
    title: "MASTER SHOWREEL",
    durationLabel: "[ADD: Runtime e.g. 01:45]",
    posterImage: "/assets/videos/showreel-poster.jpg",
    posterAlt: "Cinema camera rig on dolly track inside a moody dark studio set",
    /**
     * Once the client provides their showreel MP4 file, place it at
     * /public/assets/videos/showreel.mp4 and set videoSrc to "/assets/videos/showreel.mp4".
     */
    videoSrc: "",
    placeholderNotice:
      "[ADD: Master Showreel Video File — Drop showreel.mp4 into /public/assets/videos/]",
    caption:
      "Selected commercial frames, automotive rollers, weddings, and music performances crafted in Erode & Coimbatore.",
  },

  intro: {
    paragraph:
      "VARVIZ is a visual production and creative studio building brands through high-impact content. From commercial brand films and automotive rollers to weddings, live concerts, and high-retention studio reels — our team crafts every frame with intention, story, and visual weight.",
    ctaLabel: "Let's Work Together",
    ctaHref: "/contact",
  },

  skillsSection: {
    eyebrow: "SERVICES",
    items: [
      {
        title: "MARKETING",
        detail: "Campaigns that put your brand in front of the right audience",
      },
      {
        title: "ADVERTISEMENT",
        detail: "Ad films and creatives built to get noticed",
      },
      {
        title: "BUSINESS STRATEGY",
        detail: "Clear positioning and a plan for growth",
      },
      {
        title: "SALES OPTIMIZATION",
        detail: "Turning more enquiries into customers",
      },
      {
        title: "META ADS",
        detail: "Targeted Facebook & Instagram ad campaigns",
      },
      {
        title: "CONTENT PRODUCTION",
        detail: "Reels, brand series & social-first films",
      },
    ] as SkillItem[],
  },

  processSection: {
    eyebrow: "PROCESS",
    title: "How we grow your brand",
    steps: [
      {
        title: "Brand & business audit",
        detail: "Understand current performance, sales, customers, competitors and brand positioning.",
      },
      {
        title: "Growth strategy",
        detail: "Develop content pillars, customer profiles, marketing funnels and branch-specific campaigns.",
      },
      {
        title: "Digital infrastructure",
        detail: "Set up tracking, Meta Ads, Google Ads, website analytics and enquiry management.",
      },
      {
        title: "Content production",
        detail: "Create premium advertisements, reels, posters and personal branding content.",
      },
      {
        title: "Campaign execution",
        detail: "Launch organic content, paid campaigns and local customer acquisition.",
      },
      {
        title: "Performance optimisation",
        detail: "Analyse results every week, improve creatives and scale successful campaigns.",
      },
      {
        title: "Final performance report",
        detail: "Present follower growth, enquiries, store visits, sales growth and marketing ROI.",
      },
    ],
  },

  featuredCategories: [
    {
      slug: "best",
      title: "FEATURED PROJECTS",
      label: "01 / FEATURED PROJECTS",
      subtitle: "Our favourite films, cut together from across the studio.",
      image: "/assets/brands/card-best-1.webp",
      frames: [
        "/assets/brands/card-best-1.mp4",
        "/assets/brands/card-best-2.mp4",
        "/assets/brands/card-best-3.mp4",
      ],
      alt: "Featured projects by VARVIZ",
      accentTint: "#161616",
      clientRefs: ["VARVIZ"],
    },
    {
      slug: "hira",
      title: "HIRA",
      label: "02 / HIRA",
      subtitle: "Store launch, fashion reels and creator-led content.",
      image: "/assets/brands/card-hira-1.webp",
      frames: [
        "/assets/brands/card-hira-1.mp4",
        "/assets/brands/card-hira-2.mp4",
        "/assets/brands/card-hira-3.mp4",
      ],
      alt: "HIRA work by VARVIZ",
      accentTint: "#161616",
      clientRefs: ["Hira"],
    },
    {
      slug: "kalinga",
      title: "KALINGA",
      label: "03 / KALINGA",
      subtitle: "Handcrafted menswear, told from stitch to fitting.",
      image: "/assets/brands/card-kalinga-1.webp",
      frames: [
        "/assets/brands/card-kalinga-1.mp4",
        "/assets/brands/card-kalinga-2.mp4",
        "/assets/brands/card-kalinga-3.mp4",
      ],
      alt: "Kalinga work by VARVIZ",
      accentTint: "#161616",
      clientRefs: ["Kalinga"],
    },
    {
      slug: "macaw-fit",
      title: "MACAW FIT",
      label: "04 / MACAW FIT",
      subtitle: "Fitness studio films with high-contrast energy.",
      image: "/assets/brands/card-macaw-fit-1.webp",
      frames: [
        "/assets/brands/card-macaw-fit-1.mp4",
        "/assets/brands/card-macaw-fit-2.mp4",
        "/assets/brands/card-macaw-fit-3.mp4",
      ],
      alt: "Macaw Fit work by VARVIZ",
      accentTint: "#161616",
      clientRefs: ["Macaw Fit"],
    },
    {
      slug: "rajesh",
      title: "RAJESH JEWELLERY",
      label: "05 / RAJESH JEWELLERY",
      subtitle: "Jewellery campaigns, showroom films and presenter reels.",
      image: "/assets/brands/card-rajesh-1.webp",
      frames: [
        "/assets/brands/card-rajesh-1.mp4",
        "/assets/brands/card-rajesh-2.mp4",
        "/assets/brands/card-rajesh-3.mp4",
      ],
      alt: "Rajesh Jewellery work by VARVIZ",
      accentTint: "#161616",
      clientRefs: ["Rajesh Jewellery"],
    },
    {
      slug: "rec",
      title: "REC",
      label: "06 / REC",
      subtitle: "College fest and concert coverage for Rajalakshmi Engineering College.",
      image: "/assets/brands/card-rec-1.webp",
      frames: [
        "/assets/brands/card-rec-1.mp4",
        "/assets/brands/card-rec-2.mp4",
        "/assets/brands/card-rec-3.mp4",
      ],
      alt: "REC work by VARVIZ",
      accentTint: "#161616",
      clientRefs: ["REC"],
    },
    {
      slug: "royal-embassy",
      title: "ROYAL EMBASSY",
      label: "07 / ROYAL EMBASSY",
      subtitle: "Hotel and dining films, from kitchen to table.",
      image: "/assets/brands/card-royal-embassy-1.webp",
      frames: [
        "/assets/brands/card-royal-embassy-1.mp4",
        "/assets/brands/card-royal-embassy-2.mp4",
        "/assets/brands/card-royal-embassy-3.mp4",
      ],
      alt: "Royal Embassy work by VARVIZ",
      accentTint: "#161616",
      clientRefs: ["Royal Embassy"],
    },
    {
      slug: "sarvaa",
      title: "SARVAA SWEETS",
      label: "08 / SARVAA SWEETS",
      subtitle: "Festive food films for sweets and savouries.",
      image: "/assets/brands/card-sarvaa-1.webp",
      frames: [
        "/assets/brands/card-sarvaa-1.mp4",
        "/assets/brands/card-sarvaa-2.mp4",
        "/assets/brands/card-sarvaa-3.mp4",
      ],
      alt: "Sarvaa Sweets work by VARVIZ",
      accentTint: "#161616",
      clientRefs: ["Sarvaa Sweets"],
    },
    {
      slug: "tvs",
      title: "TVS",
      label: "09 / TVS",
      subtitle: "Two-wheeler film with an artist-led story.",
      image: "/assets/brands/card-tvs-1.webp",
      frames: [
        "/assets/brands/card-tvs-1.mp4",
        "/assets/brands/card-tvs-2.mp4",
        "/assets/brands/card-tvs-3.mp4",
      ],
      alt: "TVS work by VARVIZ",
      accentTint: "#161616",
      clientRefs: ["TVS"],
    },
  ] as FeaturedCategory[],

  workCategories: [
    { slug: "best", label: "Featured Projects" },
    { slug: "tvs", label: "TVS" },
    { slug: "macaw-fit", label: "Macaw Fit" },
    { slug: "rec", label: "REC" },
    { slug: "hira", label: "HIRA" },
    { slug: "kalinga", label: "Kalinga" },
    { slug: "rajesh", label: "Rajesh Jewellery" },
    { slug: "royal-embassy", label: "Royal Embassy" },
    { slug: "sarvaa", label: "Sarvaa Sweets" },
    { slug: "carzspa", label: "CarzSpa" },
    { slug: "ero-men", label: "Ero Men" },
  ] as const,

  workItems: [
    {
      id: "best-1",
      title: "VARVIZ — Showreel I",
      category: "best",
      categoryLabel: "Featured Projects",
      aspect: "portrait",
      image: "/assets/brands/best-1.webp",
      videoUrl: "/assets/videos/brands/best-1.mp4",
      alt: "Featured Projects — Showreel I frame",
      client: "VARVIZ",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Highlights across food, fitness, events and brand films.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "best-2",
      title: "VARVIZ — Showreel II",
      category: "best",
      categoryLabel: "Featured Projects",
      aspect: "portrait",
      image: "/assets/brands/best-2.webp",
      videoUrl: "/assets/videos/brands/best-2.mp4",
      alt: "Featured Projects — Showreel II frame",
      client: "VARVIZ",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Visuals with purpose: a cut of VARVIZ Frames work.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "hira-1",
      title: "HIRA — Friends at Hira",
      category: "hira",
      categoryLabel: "HIRA",
      aspect: "portrait",
      image: "/assets/brands/hira-1.webp",
      videoUrl: "/assets/videos/brands/hira-1.mp4",
      alt: "HIRA — Friends at Hira frame",
      client: "Hira",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "A conversation-led reel that follows friends into the store.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "hira-2",
      title: "HIRA — Store Opening",
      category: "hira",
      categoryLabel: "HIRA",
      aspect: "portrait",
      image: "/assets/brands/hira-2.webp",
      videoUrl: "/assets/videos/brands/hira-2.mp4",
      alt: "HIRA — Store Opening frame",
      client: "Hira",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Launch-day walkthrough of the Hira store with a presenter.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "hira-3",
      title: "HIRA — The Red Edit",
      category: "hira",
      categoryLabel: "HIRA",
      aspect: "portrait",
      image: "/assets/brands/hira-3.webp",
      videoUrl: "/assets/videos/brands/hira-3.mp4",
      alt: "HIRA — The Red Edit frame",
      client: "Hira",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "A fashion reel shot among greens in natural light.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "kalinga-1",
      title: "Kalinga — The Groom's Fitting",
      category: "kalinga",
      categoryLabel: "Kalinga",
      aspect: "portrait",
      image: "/assets/brands/kalinga-1.webp",
      videoUrl: "/assets/videos/brands/kalinga-1.mp4",
      alt: "Kalinga — The Groom's Fitting frame",
      client: "Kalinga",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "A wedding-wear fitting, ending on the House of Kalinga mark.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "kalinga-2",
      title: "Kalinga — From Stitch to Box",
      category: "kalinga",
      categoryLabel: "Kalinga",
      aspect: "portrait",
      image: "/assets/brands/kalinga-2.webp",
      videoUrl: "/assets/videos/brands/kalinga-2.mp4",
      alt: "Kalinga — From Stitch to Box frame",
      client: "Kalinga",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Craft and packaging details behind each Kalinga piece.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "kalinga-3",
      title: "Kalinga — The Family Fitting",
      category: "kalinga",
      categoryLabel: "Kalinga",
      aspect: "portrait",
      image: "/assets/brands/kalinga-3.webp",
      videoUrl: "/assets/videos/brands/kalinga-3.mp4",
      alt: "Kalinga — The Family Fitting frame",
      client: "Kalinga",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "A warm look at a family choosing and fitting their outfits.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "macaw-fit-1",
      title: "Macaw Fit — Strength Session",
      category: "macaw-fit",
      categoryLabel: "Macaw Fit",
      aspect: "landscape",
      image: "/assets/brands/macaw-1.webp",
      videoUrl: "/assets/videos/brands/macaw-1.mp4",
      alt: "Macaw Fit — Strength Session frame",
      client: "Macaw Fit",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Widescreen training film inside the Macaw Fit studio.",
      cameraSpecs: "Widescreen 16:9 Master",
      placeholderNote: "",
    },
    {
      id: "macaw-fit-2",
      title: "Macaw Fit — Lift Study",
      category: "macaw-fit",
      categoryLabel: "Macaw Fit",
      aspect: "portrait",
      image: "/assets/brands/macaw-2.webp",
      videoUrl: "/assets/videos/brands/macaw-2.mp4",
      alt: "Macaw Fit — Lift Study frame",
      client: "Macaw Fit",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "A sharp, stylised strength-training reel.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "macaw-fit-3",
      title: "Macaw Fit — Power Moves",
      category: "macaw-fit",
      categoryLabel: "Macaw Fit",
      aspect: "portrait",
      image: "/assets/brands/macaw-3.webp",
      videoUrl: "/assets/videos/brands/macaw-3.mp4",
      alt: "Macaw Fit — Power Moves frame",
      client: "Macaw Fit",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "High-contrast workout reel built around movement.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "rajesh-1",
      title: "Rajesh Jewellery — Prana Collection",
      category: "rajesh",
      categoryLabel: "Rajesh Jewellery",
      aspect: "portrait",
      image: "/assets/brands/rajesh-1.webp",
      videoUrl: "/assets/videos/brands/rajesh-1.mp4",
      alt: "Rajesh Jewellery — Prana Collection frame",
      client: "Rajesh Jewellery",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Models showcase the collection across the showroom.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "rajesh-2",
      title: "Rajesh Jewellery — Showroom Pooja",
      category: "rajesh",
      categoryLabel: "Rajesh Jewellery",
      aspect: "portrait",
      image: "/assets/brands/rajesh-2.webp",
      videoUrl: "/assets/videos/brands/rajesh-2.mp4",
      alt: "Rajesh Jewellery — Showroom Pooja frame",
      client: "Rajesh Jewellery",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Coverage of the pooja celebration at Rajesh Jewellery Mart.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "rajesh-3",
      title: "Rajesh Jewellery — Piercing Studio",
      category: "rajesh",
      categoryLabel: "Rajesh Jewellery",
      aspect: "portrait",
      image: "/assets/brands/rajesh-3.webp",
      videoUrl: "/assets/videos/brands/rajesh-3.mp4",
      alt: "Rajesh Jewellery — Piercing Studio frame",
      client: "Rajesh Jewellery",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Presenter-led reel with animated typography.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "rec-1",
      title: "REC — Reboot 2026",
      category: "rec",
      categoryLabel: "REC",
      aspect: "portrait",
      image: "/assets/brands/rec-1.webp",
      videoUrl: "/assets/videos/brands/rec-1.mp4",
      alt: "REC — Reboot 2026 frame",
      client: "REC",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Stage, crowd and campus coverage from the college fest.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "royal-embassy-1",
      title: "Royal Embassy — The Property",
      category: "royal-embassy",
      categoryLabel: "Royal Embassy",
      aspect: "portrait",
      image: "/assets/brands/royal-embassy-1.webp",
      videoUrl: "/assets/videos/brands/royal-embassy-1.mp4",
      alt: "Royal Embassy — The Property frame",
      client: "Royal Embassy",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "A tour of the hotel, its spaces and breakfast spread.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "royal-embassy-2",
      title: "Royal Embassy — From the Kitchen",
      category: "royal-embassy",
      categoryLabel: "Royal Embassy",
      aspect: "portrait",
      image: "/assets/brands/royal-embassy-2.webp",
      videoUrl: "/assets/videos/brands/royal-embassy-2.mp4",
      alt: "Royal Embassy — From the Kitchen frame",
      client: "Royal Embassy",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Cooking and dining moments from the restaurant.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "royal-embassy-3",
      title: "Royal Embassy — South Indian Feast",
      category: "royal-embassy",
      categoryLabel: "Royal Embassy",
      aspect: "portrait",
      image: "/assets/brands/royal-embassy-3.webp",
      videoUrl: "/assets/videos/brands/royal-embassy-3.mp4",
      alt: "Royal Embassy — South Indian Feast frame",
      client: "Royal Embassy",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "A banana-leaf meal, served and enjoyed.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "sarvaa-1",
      title: "Sarvaa Sweets — Savouries",
      category: "sarvaa",
      categoryLabel: "Sarvaa Sweets",
      aspect: "portrait",
      image: "/assets/brands/sarvaa-1.webp",
      videoUrl: "/assets/videos/brands/sarvaa-1.mp4",
      alt: "Sarvaa Sweets — Savouries frame",
      client: "Sarvaa Sweets",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "Murukku and mixture styled with Sarvaa gift tins.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "sarvaa-2",
      title: "Sarvaa Sweets — The Full Spread",
      category: "sarvaa",
      categoryLabel: "Sarvaa Sweets",
      aspect: "portrait",
      image: "/assets/brands/sarvaa-2.webp",
      videoUrl: "/assets/videos/brands/sarvaa-2.mp4",
      alt: "Sarvaa Sweets — The Full Spread frame",
      client: "Sarvaa Sweets",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "The complete sweets range in one film.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "sarvaa-3",
      title: "Sarvaa Sweets — Laddoo",
      category: "sarvaa",
      categoryLabel: "Sarvaa Sweets",
      aspect: "portrait",
      image: "/assets/brands/sarvaa-3.webp",
      videoUrl: "/assets/videos/brands/sarvaa-3.mp4",
      alt: "Sarvaa Sweets — Laddoo frame",
      client: "Sarvaa Sweets",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "A close look at the festive laddoo box.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "tvs-1",
      title: "TVS — Ntorq Story",
      category: "tvs",
      categoryLabel: "TVS",
      aspect: "portrait",
      image: "/assets/brands/tvs-1.webp",
      videoUrl: "/assets/videos/brands/tvs-1.mp4",
      alt: "TVS — Ntorq Story frame",
      client: "TVS",
      location: "Tamil Nadu",
      role: "Production & Edit",
      summary: "An artist-led promo built around the TVS scooter.",
      cameraSpecs: "Vertical 9:16 Master",
      placeholderNote: "",
    },
    {
      id: "carzspa-1",
      title: "CarzSpa — Detailing Campaign I",
      category: "carzspa",
      categoryLabel: "CarzSpa",
      aspect: "portrait",
      image: "/assets/work/carzspa-1.jpg",
      videoUrl: "/assets/videos/work/carzspa-1.mp4",
      alt: "CarzSpa automotive detailing commercial frame",
      client: "CarzSpa",
      location: "Erode & Coimbatore",
      role: "Cinematography & Post Production",
      summary: "High-gloss automotive detailing film highlighting surface finish and craft.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "",
    },
    {
      id: "carzspa-2",
      title: "CarzSpa — Detailing Campaign II",
      category: "carzspa",
      categoryLabel: "CarzSpa",
      aspect: "portrait",
      image: "/assets/work/carzspa-2.jpg",
      videoUrl: "/assets/videos/work/carzspa-2.mp4",
      alt: "CarzSpa studio automotive film frame",
      client: "CarzSpa",
      location: "Erode & Coimbatore",
      role: "Cinematography & Colour Grading",
      summary: "Fast-paced commercial cut showcasing precision ceramic coating.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "",
    },
    {
      id: "carzspa-3",
      title: "CarzSpa — Detailing Campaign III",
      category: "carzspa",
      categoryLabel: "CarzSpa",
      aspect: "portrait",
      image: "/assets/work/carzspa-3.jpg",
      videoUrl: "/assets/videos/work/carzspa-3.mp4",
      alt: "CarzSpa automotive brand film frame",
      client: "CarzSpa",
      location: "Erode & Coimbatore",
      role: "Direction & Edit",
      summary: "Brand spotlight film capturing studio care and automotive texture.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "",
    },
    {
      id: "car-cerage",
      title: "CarzSpa — Garage Feature",
      category: "carzspa",
      categoryLabel: "CarzSpa",
      aspect: "portrait",
      image: "/assets/work/car-cerage.jpg",
      videoUrl: "/assets/videos/work/car-cerage.mp4",
      alt: "CarzSpa garage commercial feature frame",
      client: "CarzSpa",
      location: "Erode & Coimbatore",
      role: "Production & Edit",
      summary: "Atmospheric garage walkthrough and automotive care showcase.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "",
    },
    {
      id: "eromen-1",
      title: "Ero Men — Brand Content I",
      category: "ero-men",
      categoryLabel: "Ero Men",
      aspect: "portrait",
      image: "/assets/work/eromen-1.jpg",
      videoUrl: "/assets/videos/work/eromen-1.mp4",
      alt: "Ero Men brand content film frame",
      client: "Ero Men",
      location: "Erode, Tamil Nadu",
      role: "Production & Edit",
      summary: "Social-first menswear campaign reel crafted for ongoing brand presence.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "",
    },
    {
      id: "eromen-2",
      title: "Ero Men — Brand Content II",
      category: "ero-men",
      categoryLabel: "Ero Men",
      aspect: "portrait",
      image: "/assets/work/eromen-2.jpg",
      videoUrl: "/assets/videos/work/eromen-2.mp4",
      alt: "Ero Men social campaign frame",
      client: "Ero Men",
      location: "Erode, Tamil Nadu",
      role: "Cinematography & Edit",
      summary: "Rhythmic menswear showcase designed for social engagement.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "",
    },
    {
      id: "eromen-3",
      title: "Ero Men — Brand Content III",
      category: "ero-men",
      categoryLabel: "Ero Men",
      aspect: "portrait",
      image: "/assets/work/eromen-3.jpg",
      videoUrl: "/assets/videos/work/eromen-3.mp4",
      alt: "Ero Men editorial reel frame",
      client: "Ero Men",
      location: "Erode, Tamil Nadu",
      role: "Direction & Post Production",
      summary: "Crisp collection lookbook film highlighting fit and styling.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "",
    },
    {
      id: "eromen-4",
      title: "Ero Men — Brand Content IV",
      category: "ero-men",
      categoryLabel: "Ero Men",
      aspect: "portrait",
      image: "/assets/work/eromen-4.jpg",
      videoUrl: "/assets/videos/work/eromen-4.mp4",
      alt: "Ero Men studio reel frame",
      client: "Ero Men",
      location: "Erode, Tamil Nadu",
      role: "Production & Colour",
      summary: "Ongoing brand content production for Ero Men.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "",
    },
  ] as WorkItem[],

  caseStudies: {
    "Sarvaa Sweets": {
      name: "SARVAA SWEETS",
      subtitle: "Food Campaign & Creative Content Production",
      industry: "Food & Confectionery",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Showcase Sarvaa Sweets through visually appealing food cinematography, highlighting the craftsmanship, richness and traditional appeal of its sweets.",
      approach:
        "A blend of cinematic food visuals, detailed product shots, warm lighting, texture-focused compositions and engaging social media content.",
    },
    // ── DRAFTS below: written by VARVIZ from the existing project notes. Confirm industry,
    //    year, brief & approach with each client before launch. ───────────────────────────
    "Music Artist": {
      name: "MUSIC ARTIST",
      subtitle: "Artist Promotional Reel",
      industry: "Music & Entertainment",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Create a promotional reel that introduces the artist's personality and sound, built to grab attention and grow their audience on social platforms.",
      approach:
        "End-to-end production, direction and edit — moody, expressive lighting, performance-led close-ups, rhythmic cutting to the music and on-screen typography crafted for vertical-first viewing.",
    },
    CarzSpa: {
      name: "CARZSPA",
      subtitle: "Automotive Detailing Campaign & Social Content",
      industry: "Automotive Care & Detailing",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Present CarzSpa's detailing and ceramic-coating services as premium craft, building trust with car owners across Erode & Coimbatore.",
      approach:
        "A campaign series of high-gloss macro shots, studio and garage walkthroughs, founder-led storytelling and fast-paced reels that put surface finish and precision front and centre.",
    },
    REC: {
      name: "REC",
      subtitle: "Brand Commercial & Event Film Production",
      industry: "Events & Entertainment",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Produce a full-length brand commercial for REC that conveys the scale, atmosphere and crowd energy of its events.",
      approach:
        "Full production and post — wide establishing shots of the stage build, crowd and behind-the-scenes coverage, balanced with clean narrative pacing in the edit.",
    },
    Hira: {
      name: "HIRA",
      subtitle: "Creative Strategy, Fashion Films & Post Production",
      industry: "Fashion & Ethnic Wear Retail",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Shape a distinct visual identity for Hira's ethnic-wear collections and bring the in-store experience to life for a social-first audience.",
      approach:
        "Concept-led creative direction from script to screen — soft natural light, intimate fabric and detail shots, graceful model movement, finished with a custom colour pipeline and sound design.",
    },
    "Ero Men": {
      name: "ERO MEN",
      subtitle: "Menswear Brand Content Production",
      industry: "Men's Fashion & Apparel",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Build an always-on stream of menswear content that keeps Ero Men's collections visible and engaging on social media.",
      approach:
        "An ongoing content series of lookbook films and rhythmic reels — styled studio sets, confident movement and crisp edits that highlight fit, fabric and styling.",
    },
    "VARVIZ Production": {
      name: "PRODUCT LAUNCH",
      subtitle: "Social-First Product Film",
      industry: "Consumer Products",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Launch a new product with a short-form film designed to grab attention in the first seconds on mobile feeds.",
      approach:
        "Concept, shoot and edit in-house — relatable unboxing moments, tight close-ups and punchy pacing tailored for mobile-first attention.",
    },
    Kalinga: {
      name: "KALINGA",
      subtitle: "Editorial Film, Editing & Colour Grading",
      industry: "Fashion & Apparel",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Deliver a refined editorial film for Kalinga with a premium, filmic finish that elevates the brand's look.",
      approach:
        "Post-production led — precise editorial pacing, a monochrome and filmic colour grade, texture-rich detail shots and a polished sound mix for final delivery.",
    },
    "Macaw Fit": {
      name: "MACAW FIT",
      subtitle: "Fitness Studio Films",
      industry: "Fitness & Lifestyle",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Show the energy and equipment of Macaw Fit and make training there look aspirational.",
      approach:
        "Low-key, high-contrast lighting, low angles and rhythmic cuts that follow each movement.",
    },
    "Rajesh Jewellery": {
      name: "RAJESH JEWELLERY MART",
      subtitle: "Jewellery Campaigns & Showroom Content",
      industry: "Jewellery Retail",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Present Rajesh Jewellery Mart's collections and in-store experience to a social-first audience.",
      approach:
        "Model-led collection films, showroom celebration coverage and presenter reels with animated typography.",
    },
    "Royal Embassy": {
      name: "ROYAL EMBASSY",
      subtitle: "Hotel & Dining Films",
      industry: "Hospitality",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Show guests what it is like to stay and dine at Royal Embassy.",
      approach:
        "A property walkthrough, kitchen close-ups and warm table-side dining moments.",
    },
    "TVS": {
      name: "TVS",
      subtitle: "Two-Wheeler Promo Film",
      industry: "Automotive",
      production: "VARVIZ",
      year: "2026",
      brief:
        "Feature the TVS scooter inside a story about an independent music artist.",
      approach:
        "Performance-led studio shots cut against road footage of the scooter.",
    },
  } as Record<string, CaseStudy>,

  marqueeStills: [
    {
      id: "m1",
      src: "/assets/categories/commercials.jpg",
      alt: "Cafe commercial still",
      caption: "Hospitality & Cafe Film",
      category: "commercials",
    },
    {
      id: "m2",
      src: "/assets/stills/still-fitness.jpg",
      alt: "Low-key athlete portrait",
      caption: "Macaw Fit / Low-Key Study",
      category: "commercials",
    },
    {
      id: "m3",
      src: "/assets/categories/automotive.jpg",
      alt: "Golden hour sedan rolling shot",
      caption: "Golden Hour Automotive",
      category: "automotive",
    },
    {
      id: "m4",
      src: "/assets/categories/weddings.jpg",
      alt: "South Indian wedding ceremony frame",
      caption: "Dream Wedding",
      category: "weddings",
    },
    {
      id: "m5",
      src: "/assets/categories/music-videos.jpg",
      alt: "Concert stage haze silhouette",
      caption: "Live Concert Capture",
      category: "music-videos",
    },
    {
      id: "m6",
      src: "/assets/categories/fashion.jpg",
      alt: "Monochrome studio menswear portrait",
      caption: "Monochrome Editorial",
      category: "fashion",
    },
    {
      id: "m7",
      src: "/assets/stills/still-motorcycle.jpg",
      alt: "Cruiser motorcycle dusk shot",
      caption: "Dusk Two-Wheeler Roller",
      category: "automotive",
    },
    {
      id: "m8",
      src: "/assets/categories/reels.jpg",
      alt: "Creator studio microphone frame",
      caption: "Brand Content Studio",
      category: "reels",
    },
    {
      id: "m9",
      src: "/assets/stills/still-bts.jpg",
      alt: "Godox softbox studio setup",
      caption: "Set & Lighting Craft",
      category: "fashion",
    },
    {
      id: "m10",
      src: "/assets/videos/showreel-poster.jpg",
      alt: "Camera dolly rig in moody studio",
      caption: "Cinema Production Rig",
      category: "commercials",
    },
  ] as MarqueeStill[],

  about: {
    eyebrow: "FOUNDER • VARVIZ STUDIO",
    headline: "ARRSHAN",
    portrait: "/assets/about/founder-bg.jpg",
    portraitAlt:
      "Arrshan — Founder of VARVIZ Studio, Entrepreneur and Cinematographer",
    portraitPlaceholderNote: "",
    tagline: "Cinematographer & Filmmaker",
    location: "Erode / Coimbatore",
    heroBio:
      "Arrshan is an entrepreneur and cinematographer based in Erode & Coimbatore, Tamil Nadu — and the founder of VARVIZ Studio. He builds brands through content: ad films, creative strategy, social-first brand content and post-production, with every frame shaped to hold attention.",
    bioLead:
      "Arrshan is an entrepreneur and cinematographer based in Erode & Coimbatore, Tamil Nadu — and the founder of VARVIZ Studio.",
    bioParagraphs: [
      "VARVIZ Studio operates at the intersection of marketing, business, and content. Whether directing ad films and commercials, shaping creative strategy, producing social-first brand content, or finishing in post-production, every frame is built to hold attention and grow brands.",
      "From Macaw Fit, Kalinga, and Sarvaa Sweets to Planet B, Royal Embassy, TVS, and CarzSpa, our studio partners with ambitious brands and creators — DM for collaborations.",
    ],
    stats: [
      { label: "FOUNDER", value: "Arrshan • Entrepreneur & Cinematographer" },
      { label: "FOCUS", value: "Marketing • Business • Content" },
      { label: "BASED IN", value: "Erode & Coimbatore" },
    ],
    selectedClients: [
      "Macaw Fit",
      "Kalinga",
      "Sarvaa Sweets",
      "Planet B",
      "Royal Embassy",
      "Dream Wedding",
      "TVS",
      "CarzSpa",
      "Hira",
      "REC",
      "Ero Men",
    ],
    gear: [
      {
        category: "CAMERA SYSTEM",
        item: "Sony A7S III",
        note: "10-bit 4:2:2 cinema capture & low-light performance",
      },
      {
        category: "STABILIZATION",
        item: "DJI Ronin Gimbal",
        note: "Smooth tracking shots, automotive & architectural motion",
      },
      {
        category: "LIGHTING",
        item: "Godox Studio & Modifier Kit",
        note: "Octagonal softboxes, tungsten key & atmospheric rim shaping",
      },
      {
        category: "POST & GRADING",
        item: "[ADD: Primary NLE & Colour Suite — e.g. DaVinci Resolve / Premiere]",
        note: "Look development, monochrome contrast & sound pacing",
      },
      {
        category: "LENSES & AUDIO",
        item: "[ADD: Exact Lens Set & Wireless Audio Kit]",
        note: "Fast primes for shallow depth-of-field & broadcast vocal capture",
      },
    ] as GearItem[],
  },

  contact: {
    eyebrow: "BOOK A PRODUCTION",
    headline: "LET'S CREATE TOGETHER",
    subcopy:
      "Partner with VARVIZ for commercial brand films, weddings, automotive shoots, music videos, and brand content retainers across Erode, Coimbatore, and destination locations.",
    email: "varvizofficial@gmail.com",
    emailHref: "mailto:varvizofficial@gmail.com",
    phoneDisplay: "+91 63791 39358",
    phoneHref: "tel:+916379139358",
    whatsappHref:
      "https://wa.me/916379139358?text=Hi%20VARVIZ%2C%20we%20would%20like%20to%20discuss%20a%20production%20project.",
    address: "Erode & Coimbatore, Tamil Nadu, India",
    addressDetail: "[ADD: Optional Studio Street Address]",
    projectTypes: [
      "Marketing",
      "Advertisement",
      "Business Strategy",
      "Sales Optimization",
      "Meta Ads",
      "Content Production",
    ],
    /** Google Form that receives "Send Message". IDs come from scripts/create-contact-form.gs */
    googleForm: {
      formId: "1FAIpQLSfUEYvpa1WTXQ0GybEzfPQMfzAkdXinV6VjbWLkIkcNy9hAsw",
      entries: {
        name: "entry.827639478",
        email: "entry.1859161848",
        projectType: "entry.835334174",
        message: "entry.1989283215",
      },
    },
    socials: [
      {
        name: "Instagram",
        handle: "@varviz_",
        href: "https://www.instagram.com/varviz_/",
      },
      {
        name: "YouTube",
        handle: "[ADD: YouTube Channel Link]",
        href: "",
      },
    ],
  },
} as const;
