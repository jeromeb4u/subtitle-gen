# SubtitleGen — Specification

## 1. Concept & Vision

SubtitleGen is a precision auto-subtitle generator for video creators. Upload any video, get frame-accurate SRT/VTT subtitles with platform-matched style presets, and export one-click social captions. It's the tool that removes the boring part so creators can focus on content.

**Tagline:** Subtitles that match your vibe.

**Tone:** Clean, professional, competent — but with personality. Not a corporate SaaS. A creator's tool that actually gets it.

---

## 2. Design Language

### Aesthetic Direction
Precision tool energy: clean surfaces, confident typography, restrained color use with a single violet creative accent. Think Linear.app meets a creative studio. Light, airy, fast.

### Color Palette
| Token | Hex | Usage |
|---|---|---|
| Background | `#f9fafb` | Page background |
| Surface | `#ffffff` | Cards, panels |
| Border | `#d1d5db` | Dividers, input borders |
| Primary | `#374151` | Headings, nav, buttons |
| Secondary | `#7c3aed` | Creative accent, CTAs, highlights |
| Success | `#16a34a` | Positive states, checkmarks |
| Text | `#111827` | Body copy |
| Muted | `#6b7280` | Captions, secondary text |

### Typography
- **Font:** Inter (Google Fonts)
- **Weights:** 400 (body), 500 (medium emphasis), 600 (headings), 700 (hero headline)
- **Scale:** 14px base, 18px lead, 48px hero, 36px section headers

### Spatial System
- Section padding: 96px vertical
- Card padding: 32px
- Grid gap: 24px
- Border radius: 12px (cards), 8px (buttons), 6px (inputs)

### Motion Philosophy
- Subtle entrance animations (fade + slight translateY, 400ms ease-out)
- Hover transitions: 150ms ease
- Progress bar animation: smooth 2s fill
- No gratuitous animation — every motion communicates state

### Visual Assets
- Icons: Lucide React (consistent stroke-based icons)
- No emoji in UI
- Geometric decorative elements (subtle gradients, rounded shapes)

---

## 3. Layout & Structure

### Page Flow
1. **NavBar** — Sticky, Logo left | Nav links center | CTA right
2. **Hero** — Full-width, centered headline + subline + CTA
3. **Subtitle Preview** — Mock upload-to-preview experience (animated)
4. **Features Grid** — 6-card grid, icon + title + description
5. **How It Works** — 3-step horizontal timeline
6. **Stats Bar** — 4 metrics, horizontal divider
7. **Testimonials** — 3 cards, creator quotes with results
8. **Pricing** — 3-tier card layout (Starter / Growth / Pro)
9. **CTA** — Centered call to action
10. **Footer** — Logo, links, copyright

### Responsive Strategy
- Mobile-first breakpoints: sm(640), md(768), lg(1024), xl(1280)
- Nav collapses to hamburger on mobile
- Feature grid: 1 col → 2 col → 3 col
- Pricing cards: stacked → 3-col

---

## 4. Features & Interactions

### NavBar
- Logo: "SubtitleGen" with violet dot accent
- Links: Features, Pricing, Supported Formats, Try Free (CTA button)
- Sticky on scroll with subtle backdrop blur

### Hero
- Headline: "Subtitles that match your vibe."
- Subline: Brief value prop
- Primary CTA: "Start Creating Free" (violet button)
- Secondary CTA: "See How It Works" (ghost)
- Subtle animated background element

### Subtitle Preview (Mock Interactive)
- Upload zone (dashed border, drag-drop aesthetic)
- "Upload Video" button
- On click → progress bar animates (0→100% over ~2s)
- On complete → subtitle preview appears showing timestamp + styled text
- 3 sample subtitle lines with alternating platform style badges (Netflix/YouTube/TikTok)

### Features Grid (6 cards)
1. **Frame-Accurate Sync** — AI timestamps every word
2. **Style Presets** — Netflix / YouTube / TikTok
3. **Auto Translation** — 20+ languages
4. **SRT/VTT/ASS Export** — All major subtitle formats
5. **Social Caption Generator** — One-click social-ready text
6. **Batch Subtitling** — Process multiple videos at once

### How It Works
- Step 1: Upload Video (drag or click)
- Step 2: AI Syncs Subtitles (automatic processing)
- Step 3: Download & Post (export formats)

### Stats Bar
- 500K+ Videos Processed
- 2M+ Hours of Content
- 50+ Languages
- 4.9/5 Average Rating

### Testimonials (3 cards)
1. "Watch time up 40% since adding subtitles" — Maya Chen, YouTuber (85K subscribers)
2. "Cut my editing time from 3 hours to 15 minutes" — Jake Rivera, TikTok creator (200K followers)
3. "The Netflix preset is genuinely gorgeous" — Sofia Park, Filmmaker

### Pricing
| Plan | Price | Features |
|---|---|---|
| Starter | Free | 3 videos/mo, basic styles, SRT export |
| Growth | $15/mo | 20 videos/mo, all styles, translation, social captions |
| Pro | $35/mo | Unlimited, batch, API access, priority support |

- Growth and Pro cards have violet accent border
- All cards: feature checklist with checkmarks

### CTA
- Headline: "Ready to subtitle smarter?"
- Button: "Get Started Free"

### Footer
- Logo + tagline left
- Links: Privacy, Terms, Contact
- Copyright: © 2026 SubtitleGen

---

## 5. Component Inventory

### Button
- Primary: bg-secondary (#7c3aed), text-white, hover:bg-secondary/90
- Secondary/Ghost: bg-transparent, border border-primary, text-primary
- Sizes: sm (32px h), md (40px h), lg (48px h)
- States: default, hover, active, disabled

### Card
- bg-surface, border border-border, rounded-xl, p-8
- Hover: subtle shadow lift
- Variants: default, featured (violet border)

### NavBar
- bg-surface/80 backdrop-blur, border-b border-border
- Logo, nav links, CTA button

### Feature Card
- Icon (violet bg-circle), title (semibold), description (muted)

### Testimonial Card
- Quote text, name, handle/platform, avatar placeholder

### Pricing Card
- Plan name, price, description, feature list, CTA button
- Featured variant with violet top border

### Badge
- Platform badges: Netflix (red tint), YouTube (red), TikTok (dark)
- Small pill shape, uppercase text, 10px font

---

## 6. Technical Approach

### Framework & Build
- **Next.js 15** with App Router
- **TypeScript**
- **Tailwind CSS v4** (CSS-first config, `@theme {}` block)
- **Lucide React** for icons
- **Inter** font via `next/font/google`

### File Structure
```
subtitle-gen/
├── app/
│   ├── globals.css      # Tailwind v4 imports + @theme {}
│   ├── layout.tsx       # Root layout with Inter font
│   └── page.tsx         # Landing page
├── public/              # Static assets
├── SPEC.md              # This spec
├── package.json
├── next.config.js
├── tsconfig.json
├── postcss.config.js
└── .gitignore
```

### Key Implementation Notes
- Client components for interactive elements (preview mock)
- Server component for static sections
- Tailwind v4: `@import "tailwindcss"` in globals.css
- `@theme {}` block defines custom design tokens
- Lucide icons as React components
- No external state management needed (static page + mock interactions)

### Deployment
- Vercel CLI: `npx vercel --yes --token <token>`
- Build command: `npx next build`
- Output dir: `.next`
