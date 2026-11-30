# Design Brief — Arrshan | Cinematographer Portfolio

## 1. Research Summary

### Client Source (`@arrshan.cinematographer`)
- **Brand / Name**: `Arrshan | Entrepreneur & Cinematographer` (`@arrshan.cinematographer`)
- **Positioning (verbatim bio)**:
  - Creator & Entrepreneur
  - Building brands through content
  - Marketing • Business • Content
  - DM for collaborations
- **Location (from captions & hashtags)**: Erode & Coimbatore, Tamil Nadu, India (`#Erode`, `#ErodeCinematographer`, `#TamilNaduBrands`).
- **Observed Content Categories**:
  1. **Brand Films & Commercials**: Hospitality/cafe reels, Saarva Sweets (Diwali campaign), Macaw Fit (gym promos), catering & product commercials, fashion show event films.
  2. **Automotive & Delivery Films**: Kia & budget car delivery films, Royal Enfield & TVS Ntorq 125 two-wheeler reels.
  3. **Weddings**: *Dream Wedding* highlight & South Indian wedding celebration films.
  4. **Music Videos & Live Concerts**: Live concert coverage (`@_nithyashree`) & outdoor music video productions.
  5. **Fashion & Editorial**: `@kalinga.men` ethnic wear shoots, high-contrast B&W studio portraits, low-key fitness/bodybuilding lighting (`@ifbbpro_harvinder`), golden-hour outdoor portraits.
  6. **Creator & Talking-Head Reels**: Educational/business reel series (*"Day 1–4"*, `120`-episode series) shot with shallow depth-of-field, broadcast microphone, emerald/teal background wash, and warm tungsten rim light.
- **Gear Observed in Grid/Captions**: Sony A7S III, DJI Ronin gimbal, Godox softbox lighting.
- **Missing Client Info (Marked with `[ADD: …]`)**: Email address, WhatsApp/phone number, exact street/studio address, full client credits/brand approvals, downloadable/hosted showreel video file, and client-approved high-resolution stills/portrait.

### Reference Benchmark (`flolapo.com` + `reference-screenshots`)
- **Typography**: Ultra-condensed tall display headlines (`Six Caps`, uppercase visual cadence) paired with clean geometric sans-serif (`Poppins`, weights 400/500) for metadata, descriptions, and navigation.
- **Layout & Pacing**: Full-viewport (`100vh`) hero with giant centered wordmark, concise uppercase subtitle, bottom `"Scroll to Explore"` + `"Featured Projects"` anchor cues; followed by full-bleed-width rounded (`8px`) overlapping sticky category cards; centered editorial intro + pill CTA; pinned `100vh` scroll-illuminated skills list with vertical fade mask; sharp contrast flip to a `#FFFFFF` light section with opposing-direction horizontal gallery rows; and a 3-column contact strip above a slim footer.
- **Motion Patterns Observed**:
  - **Rolling Text Hover**: Nav links and pill CTA buttons shift text vertically (`translateY(-100%)`) inside an `overflow: hidden` mask.
  - **Overlapping Sticky Cards**: Category tiles pin and layer upward smoothly on scroll.
  - **Scroll-Illuminated Skills**: Dimmed (`opacity: 0.12`) condensed titles illuminate to `opacity: 1` as they cross the viewport focal band.
  - **Opposing Marquee Rows**: Multi-row horizontal image galleries gliding in opposite directions.
  - **Header Adaptation**: `flolapo.com` left its white header un-inverted over the `#FFFFFF` section; we fix this via real-time section theme detection so the header cleanly swaps between light and dark states.

---

## 2. Visual System

### Color Palette
| Token | Hex | Role |
|---|---|---|
| `--bg-dark` | `#0C0C0C` | Primary cinema canvas (Hero, Work, Showreel, Skills, Footer) |
| `--bg-elevated` | `#151515` | Card surfaces, modal panels, form inputs |
| `--bg-light` | `#FFFFFF` | High-contrast editorial flip (Stills Marquee, About/Work light contrast) |
| `--text-light` | `#FFFFFF` | Primary typography on dark canvas |
| `--text-muted` | `#999999` | Secondary copy, captions, metadata |
| `--text-dark` | `#0C0C0C` | Primary typography on light canvas |
| `--accent-amber` | `#E59A3C` | Tungsten Amber accent (logo mark, active focus, showreel play ring, active filters) |
| `--border-subtle` | `rgba(255, 255, 255, 0.14)` | Hairline dividers on dark surfaces |

### Typography
- **Display Font**: `Six Caps` (Google Fonts via `next/font/google`) — Hero wordmark (`clamp(6rem, 22vw, 20rem)`), category card titles (`clamp(4rem, 9vw, 8.5rem)`), skills list (`clamp(3.75rem, 8.5vw, 8.2rem)`), page headers.
- **Body / UI Font**: `Poppins` (weights `400`, `500`, `600`) — Navigation (`14px`), taglines (`15px–18px`), body copy (`16px–18px`, `line-height: 1.65`), form controls, footer.

---

## 3. Motion Principles
1. **Smooth Cinema Scroll**: `Lenis` smooth scrolling synced with `GSAP ScrollTrigger` for zero-jitter pinning and scrubbing.
2. **Tactile Micro-Interactions**: Rolling vertical text swap on header links and pill CTAs; subtle image scale (`1.0 → 1.04`) and directional label reveal on project tiles.
3. **Editorial Reveal**: Pinned `opacity` illumination in the *What I Do* list; smooth curtain/translateY entrance reveals via `GSAP` & `Framer Motion`.
4. **Reduced Motion Respect**: All scroll pins, marquees, and parallax transforms respect `prefers-reduced-motion: reduce`, falling back to crisp static layouts and instant transitions.

---

## 4. Site Architecture & Section List

### Global Chrome
- **Slim Fixed Header**: Left `ARRSHAN` custom wordmark (auto-swaps between white and black variants based on background luminance); Right 4 links (`Home`, `Work`, `About`, `Contact`) with rolling hover effect; Mobile 2-bar burger drawer.
- **Footer**: 3-column contact strip (Email, Erode/Coimbatore Location, Phone/WhatsApp) + slim bottom bar (`Back to Top`, Copyright, `Follow Us` hover-reveal social links).

### Pages
1. **Home (`/`)**:
   - **Hero**: Giant `ARRSHAN` wordmark, uppercase positioning tagline, `"Scroll to Explore"` & `"Featured Projects"` cues.
   - **Featured Work (Overlapping Gallery)**: 6 sticky overlapping category tiles (*Commercials*, *Automotive*, *Weddings*, *Music Videos*, *Fashion & Editorial*, *Reels & Brand Content*) linking to `/work?category=...`.
   - **Showreel**: Widescreen `16:9` theatrical player with custom amber-ring play button, interactive playback controls, and placeholder slate ready for client video file.
   - **Intro & CTA**: Concise brand story + `"Let's Work Together"` pill button.
   - **What I Do (Skills Rotator)**: Pinned scroll-illuminated list (*Cinematography*, *Brand Commercials*, *Colour Grading*, *Content Production*, *Wedding Films*, *Music Videos & Live*, *Portrait & Editorial*).
   - **Stills Marquee (Light Section `#FFFFFF`)**: 3 infinite opposing-direction horizontal rows of cinema stills (pauses on hover).
   - **Contact Strip & Footer**.
2. **Work (`/work`)**:
   - Category filter bar (*All*, *Commercials*, *Automotive*, *Weddings*, *Music Videos*, *Fashion*, *Reels*) synced with URL query params.
   - Responsive editorial grid (`3:4` and `16:9` cinema framing) with hover metadata.
   - Accessible Lightbox / Project Detail modal (keyboard `Esc` / arrow navigation, project notes, camera/grading info, placeholder notes).
3. **About (`/about`)**:
   - Editorial portrait, narrative bio grounded in his Instagram positioning, client highlights list (*Macaw Fit*, *Kalinga*, *Saarva Sweets*, *Planet B*, *Royal Embassy*, *Dream Wedding*), and verified gear/skills breakdown (*Sony A7S III*, *DJI Ronin*, *Godox Lighting*, *DaVinci / Colour Grading*).
4. **Contact (`/contact`)**:
   - Minimalist underline-field inquiry form (Name, Email, Project Type select, Message) wired to Formspree or Resend via environment variable, plus direct WhatsApp, Email, and Instagram (`@arrshan.cinematographer`) action buttons.

---

## 5. Asset Structure (`/public/assets`)
- `/public/assets/categories/` — 6 featured category cover images
- `/public/assets/stills/` — stills for the Work grid and Marquee rows
- `/public/assets/about/` — cinematographer portrait & BTS gear frame
- `/public/assets/videos/` — `showreel.mp4` destination & `showreel-poster.png`
- `/public/assets/og-image.png` — Open Graph social preview card
