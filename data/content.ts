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
    eyebrow: "WHAT WE DO",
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
        title: "COLOUR GRADING",
        detail: "Teal-amber studio looks, monochrome & filmic skin tones",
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
      {
        title: "PORTRAIT & EDITORIAL",
        detail: "Studio B&W, ethnic fashion & low-key athlete portraiture",
      },
    ] as SkillItem[],
  },

  featuredCategories: [
    {
      slug: "commercials",
      title: "AD FILMS & COMMERCIALS",
      label: "01 / AD FILMS & COMMERCIALS",
      subtitle: "Creative advertisements, product films and brand campaigns.",
      image: "/assets/work/tvs.jpg",
      alt: "TVS commercial production frame by VARVIZ",
      accentTint: "#1C1612",
      clientRefs: ["TVS", "CarzSpa", "Sarva Sweets", "REC"],
    },
    {
      slug: "short-films",
      title: "CREATIVE STRATEGY",
      label: "02 / CREATIVE STRATEGY",
      subtitle: "Research, concepts, scriptwriting and creative direction.",
      image: "/assets/work/hira-feature.jpg",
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
      image: "/assets/work/eromen-1.jpg",
      alt: "Ero Men brand content production frame by VARVIZ",
      accentTint: "#101A17",
      clientRefs: ["Ero Men", "Brand Content Series"],
    },
    {
      slug: "fashion",
      title: "POST PRODUCTION",
      label: "04 / POST PRODUCTION",
      subtitle: "Editing, colour grading, sound design and final delivery.",
      image: "/assets/work/kalinga.jpg",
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
      id: "tvs-commercial",
      title: "TVS — Brand Commercial Film",
      category: "commercials",
      categoryLabel: "Ad Films & Commercials",
      aspect: "portrait",
      image: "/assets/work/tvs.jpg",
      videoUrl: "/assets/videos/work/tvs.mp4",
      alt: "TVS commercial film frame by VARVIZ",
      client: "TVS",
      location: "Tamil Nadu",
      role: "Production, Direction & Edit",
      summary: "Dynamic commercial campaign film crafted for TVS.",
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
      title: "Sarva Sweets — Brand Film I",
      category: "commercials",
      categoryLabel: "Ad Films & Commercials",
      aspect: "portrait",
      image: "/assets/work/sarva-sweet-1.jpg",
      videoUrl: "/assets/videos/work/sarva-sweet-1.mp4",
      alt: "Sarva Sweets commercial campaign frame",
      client: "Sarva Sweets",
      location: "Erode, Tamil Nadu",
      role: "Cinematography & Colour Grading",
      summary: "Warm tactile commercial film celebrating traditional sweets and craft.",
      cameraSpecs: "VARVIZ Production Rig • 1080×1920 Master",
      placeholderNote: "[OPTIONAL: Add specific campaign title & camera/lens notes]",
    },
    {
      id: "sarva-sweet-v8",
      title: "Sarva Sweets — Festive Cut",
      category: "commercials",
      categoryLabel: "Ad Films & Commercials",
      aspect: "portrait",
      image: "/assets/work/sarva-sweet-v8.jpg",
      videoUrl: "/assets/videos/work/sarva-sweet-v8.mp4",
      alt: "Sarva Sweets festive commercial frame",
      client: "Sarva Sweets",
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
    bioLead:
      "Founded by Arrshan — Entrepreneur & Cinematographer based in Erode & Coimbatore, Tamil Nadu, building brands through content.",
    bioParagraphs: [
      "VARVIZ Studio operates at the intersection of marketing, business, and content. Whether directing ad films and commercials, shaping creative strategy, producing social-first brand content, or finishing in post-production, every frame is built to hold attention and grow brands.",
      "From Macaw Fit, Kalinga, and Saarva Sweets to Planet B, Royal Embassy, TVS, and CarzSpa, our studio partners with ambitious brands and creators — DM for collaborations.",
    ],
    stats: [
      { label: "FOUNDER", value: "Arrshan • Entrepreneur & Cinematographer" },
      { label: "FOCUS", value: "Marketing • Business • Content" },
      { label: "BASED IN", value: "Erode & Coimbatore" },
    ],
    selectedClients: [
      "Macaw Fit",
      "Kalinga",
      "Saarva Sweets",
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
