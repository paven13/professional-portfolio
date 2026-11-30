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
    name: "ARRSHAN",
    fullName: "Arrshan | Entrepreneur & Cinematographer",
    role: "Cinematographer",
    instagramHandle: "@arrshan.cinematographer",
    instagramUrl: "https://www.instagram.com/arrshan.cinematographer/",
    secondaryHandles: ["@arrshan.frames", "@arrshan.photography"],
    location: "Erode & Coimbatore, Tamil Nadu, India",
    serviceRegion: "Tamil Nadu & Destination Commissions",
    copyrightYear: "2026",
  },

  seo: {
    title: "ARRSHAN — Freelance Cinematographer & Creator | Erode & Coimbatore",
    description:
      "Portfolio of Arrshan (@arrshan.cinematographer) — Cinematographer, Creator & Entrepreneur building brands through content across Commercials, Automotive, Weddings, Music Videos, Fashion & Reels.",
    ogImage: "/assets/og-image.jpg",
  },

  navLinks: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    wordmark: "ARRSHAN",
    taglineLines: [
      "CINEMATOGRAPHER • CREATOR • ENTREPRENEUR",
      "BUILDING BRANDS THROUGH CONTENT — ERODE & COIMBATORE",
    ],
    subTagline: "Marketing • Business • Content",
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
      "Creator & Entrepreneur building brands through content. From commercial brand films and automotive rollers to weddings, live concerts, and high-retention studio reels — every frame is crafted with intention, story, and visual weight.",
    ctaLabel: "Let's Work Together",
    ctaHref: "/contact",
  },

  skillsSection: {
    eyebrow: "WHAT I DO",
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
      slug: "short-films",
      title: "SHORT FILMS",
      label: "01 / NARRATIVE CINEMA",
      subtitle: "Atmospheric narrative visuals, pacing & visual storytelling",
      image: "/assets/categories/short-films.jpg",
      alt: "Cinema camera rig on dolly track inside a moody dark studio set",
      accentTint: "#121214",
      clientRefs: ["@arrshan.frames", "Independent Narrative"],
    },
    {
      slug: "commercials",
      title: "BRAND COMMERCIALS",
      label: "02 / ADS & BRANDS",
      subtitle: "Hospitality, sweets, fitness & regional brand campaigns",
      image: "/assets/categories/commercials.jpg",
      alt: "Atmospheric specialty cafe commercial film frame with warm tungsten light",
      accentTint: "#1C1612",
      clientRefs: ["Saarva Sweets", "Macaw Fit", "Planet B", "Royal Embassy"],
    },
    {
      slug: "weddings",
      title: "WEDDINGS",
      label: "03 / WEDDINGS",
      subtitle: "Luminous South Indian ceremonies & Dream Wedding films",
      image: "/assets/categories/weddings.jpg",
      alt: "South Indian wedding film frame in warm temple lamp light",
      accentTint: "#201912",
      clientRefs: ["Dream Wedding"],
    },
    {
      slug: "music-videos",
      title: "MUSIC VIDEOS",
      label: "04 / MUSIC & LIVE",
      subtitle: "Live concert films & atmospheric music video direction",
      image: "/assets/categories/music-videos.jpg",
      alt: "Live concert performer silhouette with warm amber and emerald stage haze",
      accentTint: "#101A17",
      clientRefs: ["@_nithyashree Live Concert", "Outdoor Music Video"],
    },
    {
      slug: "automotive",
      title: "AUTOMOTIVE",
      label: "05 / AUTOMOTIVE",
      subtitle: "Golden-hour delivery films & rolling highway sequences",
      image: "/assets/categories/automotive.jpg",
      alt: "Golden hour rolling shot of a dark metallic sedan on a palm-lined highway",
      accentTint: "#1F1710",
      clientRefs: ["Kia Delivery Film", "Royal Enfield", "TVS Ntorq 125"],
    },
    {
      slug: "fashion",
      title: "FASHION & REELS",
      label: "06 / EDITORIAL & CONTENT",
      subtitle: "Ethnic menswear, studio B&W & creator brand series",
      image: "/assets/categories/fashion.jpg",
      alt: "High contrast black and white studio menswear editorial portrait",
      accentTint: "#161616",
      clientRefs: ["@kalinga.men", "@ifbbpro_harvinder", "Creator Series"],
    },
  ] as FeaturedCategory[],

  workCategories: [
    { slug: "all", label: "All Work" },
    { slug: "short-films", label: "Short Films" },
    { slug: "commercials", label: "Commercials & Ads" },
    { slug: "weddings", label: "Weddings" },
    { slug: "music-videos", label: "Music Videos" },
    { slug: "automotive", label: "Automotive" },
    { slug: "fashion", label: "Fashion & Editorial" },
    { slug: "reels", label: "Reels & Content" },
  ] as const,

  workItems: [
    {
      id: "narrative-short-film-study",
      title: "Nocturne Frame — Short Film Cinematography",
      category: "short-films",
      categoryLabel: "Short Films",
      aspect: "landscape",
      image: "/assets/categories/short-films.jpg",
      alt: "Cinema camera dolly rig inside a moody dark studio set with amber flare",
      client: "Arrshan Frames / [ADD: Film Title]",
      location: "Erode & Coimbatore",
      role: "Director of Photography",
      summary:
        "Mood-driven narrative cinematography crafted with controlled practical lighting, dolly tracking, and theatrical contrast.",
      cameraSpecs: "Sony A7S III • Dolly Track • [ADD: Prime Lens Set]",
      instagramUrl: "https://www.instagram.com/arrshan.cinematographer/",
      placeholderNote: "[ADD: Replace stand-in frame with actual short film still & link]",
    },
    {
      id: "saarva-sweets-diwali",
      title: "Saarva Sweets — Festive Brand Film",
      category: "commercials",
      categoryLabel: "Commercials",
      aspect: "landscape",
      image: "/assets/categories/commercials.jpg",
      alt: "Moody warm-lit commercial frame for hospitality and festive brand film",
      client: "Saarva Sweets",
      location: "Erode, Tamil Nadu",
      role: "Cinematography & Colour Grading",
      summary:
        "Festive commercial campaign blending warm tactile product close-ups with shallow-depth storytelling.",
      cameraSpecs: "Sony A7S III • Gimbal Movement • [ADD: Lens & Frame Rate]",
      instagramUrl: "https://www.instagram.com/p/DbqaudCPRVq/",
      placeholderNote: "[ADD: Replace placeholder still with final Saarva Sweets frame/video]",
    },
    {
      id: "macaw-fit-campaign",
      title: "Macaw Fit — Gym Commercial & Athlete Study",
      category: "commercials",
      categoryLabel: "Commercials",
      aspect: "portrait",
      image: "/assets/stills/still-fitness.jpg",
      alt: "Low-key sculpted rim-lit fitness athlete portrait on pure black background",
      client: "Macaw Fit / @ifbbpro_harvinder",
      location: "Erode, Tamil Nadu",
      role: "Director of Photography",
      summary:
        "High-contrast low-key gym visuals and physique rim-lighting built for Erode's flagship fitness campaign.",
      cameraSpecs: "Sony A7S III • Godox Directional Modifiers",
      instagramUrl: "https://www.instagram.com/p/DcBYi-Uv1Uz/",
      placeholderNote: "[ADD: Replace stand-in still with actual Macaw Fit frame]",
    },
    {
      id: "kia-golden-hour-delivery",
      title: "Kia & Sedan — Golden Hour Delivery Film",
      category: "automotive",
      categoryLabel: "Automotive",
      aspect: "landscape",
      image: "/assets/categories/automotive.jpg",
      alt: "Golden hour highway rolling shot of a dark metallic sedan",
      client: "[ADD: Private / Dealership Client]",
      location: "Erode & Coimbatore Highways",
      role: "Cinematography, Gimbal Rig & Edit",
      summary:
        "Dynamic low-angle rolling shots and golden-hour flare crafted to turn vehicle delivery milestones into cinema.",
      cameraSpecs: "Sony A7S III • DJI Ronin Gimbal • [ADD: Roller Rig Specs]",
      instagramUrl: "https://www.instagram.com/p/DZPPYXLxZOr/",
      placeholderNote: "[ADD: Replace stand-in still with original Kia/delivery reel still]",
    },
    {
      id: "cruiser-dusk-roller",
      title: "Royal Enfield & Two-Wheeler Dusk Series",
      category: "automotive",
      categoryLabel: "Automotive",
      aspect: "portrait",
      image: "/assets/stills/still-motorcycle.jpg",
      alt: "Black cruiser motorcycle on a misty dusk highway with amber headlight beam",
      client: "[ADD: Two-Wheeler Delivery / Brand Credit]",
      location: "Tamil Nadu",
      role: "Cinematography & Sound Design",
      summary:
        "Moody dusk tracking frames capturing exhaust rumble, headlight cut, and asphalt texture.",
      cameraSpecs: "Sony A7S III • Low-Light ISO Profile",
      instagramUrl: "https://www.instagram.com/p/DbVGmJLx00g/",
      placeholderNote: "[ADD: Replace stand-in still with Royal Enfield / Ntorq frame]",
    },
    {
      id: "dream-wedding-film",
      title: "Dream Wedding — South Indian Celebration",
      category: "weddings",
      categoryLabel: "Weddings",
      aspect: "landscape",
      image: "/assets/categories/weddings.jpg",
      alt: "South Indian wedding couple bathed in warm golden ceremony light",
      client: "[ADD: Couple Name — With Permission]",
      location: "Tamil Nadu",
      role: "Lead Cinematographer",
      summary:
        "Luminous, candid wedding storytelling emphasizing natural skin tones, traditional textiles, and unscripted emotion.",
      cameraSpecs: "Sony A7S III • Natural & Practical Temple Lighting",
      instagramUrl: "https://www.instagram.com/p/DZfu6D-TieU/",
      placeholderNote: "[ADD: Replace stand-in still with approved Dream Wedding frame]",
    },
    {
      id: "nithyashree-live-concert",
      title: "Nithyashree — Live Concert Film",
      category: "music-videos",
      categoryLabel: "Music Videos",
      aspect: "landscape",
      image: "/assets/categories/music-videos.jpg",
      alt: "Concert performer silhouetted against warm amber and emerald volumetric stage haze",
      client: "@_nithyashree",
      location: "Tamil Nadu",
      role: "Cinematographer & Live Capture",
      summary:
        "Atmospheric stage coverage balancing dramatic backlit haze, crowd energy, and tight performance close-ups.",
      cameraSpecs: "Sony A7S III • Fast Prime Lenses • [ADD: Audio Sync Specs]",
      instagramUrl: "https://www.instagram.com/p/DcGfLdRPxBD/",
      placeholderNote: "[ADD: Replace stand-in still with live concert video/still]",
    },
    {
      id: "kalinga-monochrome-editorial",
      title: "Kalinga & Studio Monochrome Portraits",
      category: "fashion",
      categoryLabel: "Fashion & Editorial",
      aspect: "landscape",
      image: "/assets/categories/fashion.jpg",
      alt: "High-contrast black and white studio fashion portrait in tailored suit",
      client: "@kalinga.men / Studio Editorial",
      location: "Erode, Tamil Nadu",
      role: "Direction, Lighting & Photography",
      summary:
        "Silver-gelatin inspired monochrome portraiture and tailored ethnic menswear campaigns with crisp shadow sculpt.",
      cameraSpecs: "Godox Studio Strobe / Softbox • [ADD: Body & Lens]",
      instagramUrl: "https://www.instagram.com/p/DZ__zrqR8D2/",
      placeholderNote: "[ADD: Replace stand-in still with @kalinga.men editorial frame]",
    },
    {
      id: "studio-bts-lighting",
      title: "Studio Lighting & Set Craft",
      category: "fashion",
      categoryLabel: "Fashion & Editorial",
      aspect: "portrait",
      image: "/assets/stills/still-bts.jpg",
      alt: "Behind the scenes octagonal softbox and tripod rig in warm studio",
      client: "Arrshan Studio Production",
      location: "Erode, Tamil Nadu",
      role: "Lighting Setup & Production",
      summary:
        "Behind-the-scenes set shaping with Godox modifiers for controlled commercial and portrait sessions.",
      cameraSpecs: "Godox Octabox • Mirrorless Rig",
      placeholderNote: "[ADD: Replace stand-in BTS frame with Arrshan studio photo]",
    },
    {
      id: "building-brands-reel-series",
      title: "Building Brands Through Content — Studio Series",
      category: "reels",
      categoryLabel: "Reels & Content",
      aspect: "landscape",
      image: "/assets/categories/reels.jpg",
      alt: "Creator beside broadcast mic with emerald background and warm tungsten rim light",
      client: "@arrshan.cinematographer",
      location: "Erode, Tamil Nadu",
      role: "Creator, Script, Lighting & Edit",
      summary:
        "Signature talking-head business & cinematography series pairing emerald-teal ambience, warm tungsten skin tones, and kinetic italic typography.",
      cameraSpecs: "Sony A7S III • Broadcast Mic • Dual-Tone Studio Light",
      instagramUrl: "https://www.instagram.com/reel/DeO3wwkvTPK/",
      placeholderNote: "[ADD: Replace stand-in still with high-res frame from reel series]",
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
    eyebrow: "THE FILMMAKER",
    headline: "ARRSHAN",
    portrait: "/assets/about/portrait.jpg",
    portraitAlt:
      "Portrait of Arrshan holding a mirrorless cinema camera on a motorized gimbal",
    portraitPlaceholderNote:
      "[ADD: Replace with official portrait photograph of Arrshan]",
    bioLead:
      "I'm Arrshan — a freelance cinematographer, creator, and entrepreneur based in Erode & Coimbatore, Tamil Nadu, focused on building brands through content.",
    bioParagraphs: [
      "My work sits where cinematic craft meets real business growth. Whether directing commercial campaigns for regional hospitality and fitness brands, capturing automotive delivery milestones at golden hour, documenting South Indian weddings, or shooting live concerts, every frame is designed to hold attention.",
      "Beyond client shoots, I share transparent insights on cinematography, client trust, and creative entrepreneurship through my ongoing talking-head series on Instagram — helping brands and fellow creators understand what makes visual storytelling actually convert.",
    ],
    stats: [
      { label: "BASED IN", value: "Erode & Coimbatore" },
      { label: "FOCUS", value: "Brand Films & Cinema" },
      { label: "AVAILABILITY", value: "[ADD: Q2/Q3 Booking Status]" },
    ],
    selectedClients: [
      "Macaw Fit",
      "Kalinga (@kalinga.men)",
      "Saarva Sweets",
      "Planet B",
      "Royal Embassy",
      "@_nithyashree (Live Concert)",
      "@ifbbpro_harvinder",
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
    eyebrow: "BOOK A SHOOT",
    headline: "LET'S CREATE TOGETHER",
    subcopy:
      "Available for commercial brand films, weddings, automotive shoots, music videos, and brand content retainers across Erode, Coimbatore, and destination locations.",
    email: "[ADD: arrshan@example.com]",
    emailHref: "mailto:arrshan@example.com",
    phoneDisplay: "[ADD: +91 XXXXX XXXXX]",
    phoneHref: "tel:+910000000000",
    whatsappHref:
      "https://wa.me/910000000000?text=Hi%20Arrshan%2C%20I%20would%20like%20to%20discuss%20a%20cinematography%20project.",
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
        handle: "@arrshan.cinematographer",
        href: "https://www.instagram.com/arrshan.cinematographer/",
      },
      {
        name: "Frames",
        handle: "@arrshan.frames",
        href: "https://www.instagram.com/arrshan.frames/",
      },
      {
        name: "YouTube",
        handle: "[ADD: YouTube Channel Link]",
        href: "",
      },
    ],
  },
} as const;
