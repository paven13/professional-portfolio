export type CategorySlug =
  | "short-films"
  | "commercials"
  | "automotive"
  | "weddings"
  | "music-videos"
  | "fashion"
  | "reels";

export interface FeaturedCategory {
  slug: CategorySlug;
  title: string;
  label: string;
  subtitle: string;
  image: string;
  /** Three portrait (9:16) stills shown side by side on wide screens */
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
    instagramHandle: "@arrshan.cinematographer",
    instagramUrl: "https://www.instagram.com/arrshan.cinematographer/",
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
    { label: "Process", href: "/about#process", bold: false },
    { label: "Start a Project", href: "/contact", bold: true },
  ],

  hero: {
    wordmark: "VARVIZ",
    taglineLines: [
      "VISUAL PRODUCTION • CINEMATOGRAPHY • BRAND FILMS",
      "BUILDING BRANDS THROUGH CONTENT — ERODE & COIMBATORE",
    ],
    subTagline: "Strategy • Production • Content",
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
        title: "CINEMATOGRAPHY",
        detail: "Narrative framing, gimbal movement & visual storytelling",
      },
      {
        title: "BRAND COMMERCIALS",
        detail: "Product, hospitality, fitness & launch films that convert",
      },
      {
        title: "CONTENT PRODUCTION",
        detail: "High-retention creator reels, talking-head & brand series",
      },
      {
        title: "SHORT FILMS",
        detail: "Narrative cinema, visual pacing & atmospheric mood",
      },
      {
        title: "WEDDING FILMS",
        detail: "Intimate South Indian ceremonies & Dream Wedding films",
      },
      {
        title: "MUSIC VIDEOS & LIVE",
        detail: "Concert stage capture & narrative music visuals",
      },
    ] as SkillItem[],
  },

  featuredCategories: [
    {
      slug: "commercials",
      title: "AD FILMS & COMMERCIALS",
      label: "01 / AD FILMS & COMMERCIALS",
      subtitle: "Creative advertisements, product films and brand campaigns.",
      image: "/assets/featured/commercials-2.webp",
      frames: [
        "/assets/featured/commercials-1.webp",
        "/assets/featured/commercials-2.webp",
        "/assets/featured/commercials-3.webp",
      ],
      alt: "Sarvaa Sweets commercial production frame by VARVIZ",
      accentTint: "#1C1612",
      clientRefs: ["CarzSpa", "Sarvaa Sweets", "REC"],
    },
    {
      slug: "short-films",
      title: "CREATIVE STRATEGY",
      label: "02 / CREATIVE STRATEGY",
      subtitle: "Research, concepts, scriptwriting and creative direction.",
      image: "/assets/featured/short-films-2.webp",
      frames: [
        "/assets/featured/short-films-1.webp",
        "/assets/featured/short-films-2.webp",
        "/assets/featured/short-films-3.webp",
      ],
      alt: "Hira campaign creative direction frame by VARVIZ",
      accentTint: "#121214",
      clientRefs: ["Hira", "Creative Direction"],
    },
    {
      slug: "reels",
      title: "BRAND CONTENT PRODUCTION",
      label: "03 / BRAND CONTENT PRODUCTION",
      subtitle:
        "Social-first films, campaign content and ongoing brand production.",
      image: "/assets/featured/reels-2.webp",
      frames: [
        "/assets/featured/reels-1.webp",
        "/assets/featured/reels-2.webp",
        "/assets/featured/reels-3.webp",
      ],
      alt: "Ero Men brand content production frame by VARVIZ",
      accentTint: "#101A17",
      clientRefs: ["Ero Men", "Brand Content Series"],
    },
    {
      slug: "fashion",
      title: "POST PRODUCTION",
      label: "04 / POST PRODUCTION",
      subtitle: "Editing, colour grading, sound design and final delivery.",
      image: "/assets/featured/fashion-2.webp",
      frames: [
        "/assets/featured/fashion-1.webp",
        "/assets/featured/fashion-2.webp",
        "/assets/featured/fashion-3.webp",
      ],
      alt: "Kalinga editorial post-production and colour grade frame by VARVIZ",
      accentTint: "#161616",
      clientRefs: ["Kalinga", "Colour Grading", "Sound & Final Delivery"],
    },
  ] as FeaturedCategory[],

  workCategories: [
    { slug: "all", label: "All Work" },
    { slug: "commercials", label: "Ad Films & Commercials" },
    { slug: "short-films", label: "Creative Strategy" },
    { slug: "reels", label: "Brand Content Production" },
    { slug: "fashion", label: "Post Production" },
  ] as const,

  workItems: [
    {
      id: "artist-promo-reel",
      title: "Music Artist — Promo Reel",
      category: "reels",
      categoryLabel: "Brand Content Production",
      aspect: "portrait",
      image: "/assets/work/tvs.jpg",
      videoUrl: "/assets/videos/work/tvs.mp4",
      alt: "Music artist promotional reel frame by VARVIZ",
      client: "Music Artist",
      location: "Tamil Nadu",
      role: "Production, Direction & Edit",
      summary: "Promotional reel crafted for an independent music artist.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "carzspa-1",
      title: "CarzSpa — Detailing Campaign I",
      category: "commercials",
      categoryLabel: "Ad Films & Commercials",
      aspect: "portrait",
      image: "/assets/work/carzspa-1.jpg",
      videoUrl: "/assets/videos/work/carzspa-1.mp4",
      alt: "CarzSpa automotive detailing commercial frame",
      client: "CarzSpa",
      location: "Erode & Coimbatore",
      role: "Cinematography & Post Production",
      summary: "High-gloss automotive detailing film highlighting surface finish and craft.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "carzspa-2",
      title: "CarzSpa — Detailing Campaign II",
      category: "commercials",
      categoryLabel: "Ad Films & Commercials",
      aspect: "portrait",
      image: "/assets/work/carzspa-2.jpg",
      videoUrl: "/assets/videos/work/carzspa-2.mp4",
      alt: "CarzSpa studio automotive film frame",
      client: "CarzSpa",
      location: "Erode & Coimbatore",
      role: "Cinematography & Colour Grading",
      summary: "Fast-paced commercial cut showcasing precision ceramic coating.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "carzspa-3",
      title: "CarzSpa — Detailing Campaign III",
      category: "commercials",
      categoryLabel: "Ad Films & Commercials",
      aspect: "portrait",
      image: "/assets/work/carzspa-3.jpg",
      videoUrl: "/assets/videos/work/carzspa-3.mp4",
      alt: "CarzSpa automotive brand film frame",
      client: "CarzSpa",
      location: "Erode & Coimbatore",
      role: "Direction & Edit",
      summary: "Brand spotlight film capturing studio care and automotive texture.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "car-cerage",
      title: "CarzSpa — Garage Feature",
      category: "commercials",
      categoryLabel: "Ad Films & Commercials",
      aspect: "portrait",
      image: "/assets/work/car-cerage.jpg",
      videoUrl: "/assets/videos/work/car-cerage.mp4",
      alt: "CarzSpa garage commercial feature frame",
      client: "CarzSpa",
      location: "Erode & Coimbatore",
      role: "Production & Edit",
      summary: "Atmospheric garage walkthrough and automotive care showcase.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "sarva-sweet-1",
      title: "Sarvaa Sweets — Brand Film I",
      category: "commercials",
      categoryLabel: "Ad Films & Commercials",
      aspect: "portrait",
      image: "/assets/work/sarva-sweet-1.jpg",
      videoUrl: "/assets/videos/work/sarva-sweet-1.mp4",
      alt: "Sarvaa Sweets commercial campaign frame",
      client: "Sarvaa Sweets",
      location: "Erode, Tamil Nadu",
      role: "Cinematography & Colour Grading",
      summary: "Warm tactile commercial film celebrating traditional sweets and craft.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "sarva-sweet-v8",
      title: "Sarvaa Sweets — Festive Cut",
      category: "commercials",
      categoryLabel: "Ad Films & Commercials",
      aspect: "portrait",
      image: "/assets/work/sarva-sweet-v8.jpg",
      videoUrl: "/assets/videos/work/sarva-sweet-v8.mp4",
      alt: "Sarvaa Sweets festive commercial frame",
      client: "Sarvaa Sweets",
      location: "Erode, Tamil Nadu",
      role: "Direction, Edit & Grade",
      summary: "Crisp festive campaign cut built for high-retention brand storytelling.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "rec-commercial",
      title: "REC — Brand Commercial",
      category: "commercials",
      categoryLabel: "Ad Films & Commercials",
      aspect: "portrait",
      image: "/assets/work/rec.jpg",
      videoUrl: "/assets/videos/work/rec.mp4",
      alt: "REC commercial production frame",
      client: "REC",
      location: "Tamil Nadu",
      role: "Full Production & Post",
      summary: "Full-length brand commercial balancing narrative pacing and clean visuals.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "hira-feature",
      title: "Hira — Campaign Concept Film",
      category: "short-films",
      categoryLabel: "Creative Strategy",
      aspect: "portrait",
      image: "/assets/work/hira-feature.jpg",
      videoUrl: "/assets/videos/work/hira-feature.mp4",
      alt: "Hira campaign concept film frame",
      client: "Hira",
      location: "Tamil Nadu",
      role: "Creative Strategy & Direction",
      summary: "Concept-led brand film shaped from script through visual direction.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "hira-1",
      title: "Hira — Visual Story I",
      category: "short-films",
      categoryLabel: "Creative Strategy",
      aspect: "portrait",
      image: "/assets/work/hira-1.jpg",
      videoUrl: "/assets/videos/work/hira-1.mp4",
      alt: "Hira visual story frame",
      client: "Hira",
      location: "Tamil Nadu",
      role: "Creative Direction & Cinematography",
      summary: "Narrative-driven brand piece with intentional framing and mood.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "eromen-1",
      title: "Ero Men — Brand Content I",
      category: "reels",
      categoryLabel: "Brand Content Production",
      aspect: "portrait",
      image: "/assets/work/eromen-1.jpg",
      videoUrl: "/assets/videos/work/eromen-1.mp4",
      alt: "Ero Men brand content film frame",
      client: "Ero Men",
      location: "Erode, Tamil Nadu",
      role: "Production & Edit",
      summary: "Social-first menswear campaign reel crafted for ongoing brand presence.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "eromen-2",
      title: "Ero Men — Brand Content II",
      category: "reels",
      categoryLabel: "Brand Content Production",
      aspect: "portrait",
      image: "/assets/work/eromen-2.jpg",
      videoUrl: "/assets/videos/work/eromen-2.mp4",
      alt: "Ero Men social campaign frame",
      client: "Ero Men",
      location: "Erode, Tamil Nadu",
      role: "Cinematography & Edit",
      summary: "Rhythmic menswear showcase designed for social engagement.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "eromen-3",
      title: "Ero Men — Brand Content III",
      category: "reels",
      categoryLabel: "Brand Content Production",
      aspect: "portrait",
      image: "/assets/work/eromen-3.jpg",
      videoUrl: "/assets/videos/work/eromen-3.mp4",
      alt: "Ero Men editorial reel frame",
      client: "Ero Men",
      location: "Erode, Tamil Nadu",
      role: "Direction & Post Production",
      summary: "Crisp collection lookbook film highlighting fit and styling.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "eromen-4",
      title: "Ero Men — Brand Content IV",
      category: "reels",
      categoryLabel: "Brand Content Production",
      aspect: "portrait",
      image: "/assets/work/eromen-4.jpg",
      videoUrl: "/assets/videos/work/eromen-4.mp4",
      alt: "Ero Men studio reel frame",
      client: "Ero Men",
      location: "Erode, Tamil Nadu",
      role: "Production & Colour",
      summary: "Ongoing brand content production for Ero Men.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "phone-reel",
      title: "Product Launch — Social Film",
      category: "reels",
      categoryLabel: "Brand Content Production",
      aspect: "portrait",
      image: "/assets/work/phone-reel.jpg",
      videoUrl: "/assets/videos/work/phone-reel.mp4",
      alt: "Product launch social film frame",
      client: "VARVIZ Production",
      location: "Erode & Coimbatore",
      role: "Concept, Shoot & Edit",
      summary: "Social-first product film tailored for mobile-first attention.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add client name & campaign notes]",
    },
    {
      id: "kalinga-editorial",
      title: "Kalinga — Editorial & Colour Cut",
      category: "fashion",
      categoryLabel: "Post Production",
      aspect: "portrait",
      image: "/assets/work/kalinga.jpg",
      videoUrl: "/assets/videos/work/kalinga.mp4",
      alt: "Kalinga editorial post-production frame",
      client: "Kalinga",
      location: "Erode, Tamil Nadu",
      role: "Editing, Colour Grading & Sound",
      summary: "Editorial menswear cut with refined monochrome/filmic grading and pacing.",
      cameraSpecs: "VARVIZ Post Suite • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & grading notes]",
    },
    {
      id: "hira-2",
      title: "Hira — Post & Grade Cut II",
      category: "fashion",
      categoryLabel: "Post Production",
      aspect: "portrait",
      image: "/assets/work/hira-2.jpg",
      videoUrl: "/assets/videos/work/hira-2.mp4",
      alt: "Hira post-production cut frame",
      client: "Hira",
      location: "Tamil Nadu",
      role: "Editing & Colour Grading",
      summary: "Polished editorial cut with custom colour pipeline and sound design.",
      cameraSpecs: "VARVIZ Post Suite • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & grading notes]",
    },
    {
      id: "hira-3",
      title: "Hira — Post & Grade Cut III",
      category: "fashion",
      categoryLabel: "Post Production",
      aspect: "portrait",
      image: "/assets/work/hira-3.jpg",
      videoUrl: "/assets/videos/work/hira-3.mp4",
      alt: "Hira colour graded cut frame",
      client: "Hira",
      location: "Tamil Nadu",
      role: "Editing, Sound & Final Delivery",
      summary: "Final master delivery combining tight rhythmic editing and tonal grade.",
      cameraSpecs: "VARVIZ Post Suite • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & grading notes]",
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
    email: "[ADD: hello@varviz.studio]",
    emailHref: "mailto:hello@varviz.studio",
    phoneDisplay: "+91 63791 39358",
    phoneHref: "tel:+916379139358",
    whatsappHref:
      "https://wa.me/916379139358?text=Hi%20VARVIZ%2C%20we%20would%20like%20to%20discuss%20a%20production%20project.",
    address: "Erode & Coimbatore, Tamil Nadu, India",
    addressDetail: "[ADD: Optional Studio Street Address]",
    projectTypes: [
      "Brand Film / Commercial",
      "Automotive / Delivery Film",
      "Wedding Cinematography",
      "Music Video / Live Concert",
      "Fashion / Editorial Shoot",
      "Reels & Brand Content Retainer",
    ],
    socials: [
      {
        name: "Instagram",
        handle: "@varviz.studio",
        href: "https://www.instagram.com/varviz.studio/",
      },
      {
        name: "Frames",
        handle: "@varviz.frames",
        href: "https://www.instagram.com/varviz.frames/",
      },
      {
        name: "YouTube",
        handle: "[ADD: YouTube Channel Link]",
        href: "",
      },
    ],
  },
} as const;
