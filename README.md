# Zakaria Boubkeraoui Portfolio

> Premium futuristic multi-page portfolio — built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, GSAP & Lenis.

---

## ✨ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** (App Router) | Framework |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Styling |
| **Framer Motion** | Animations |
| **GSAP** | Advanced animations |
| **Lenis** | Smooth scrolling |
| **next-intl** | Multilingual (EN / FR / AR) |
| **React Icons** | Icon library |

---

## 🚀 Installation

### Prerequisites
- Node.js 18+
- npm or yarn or pnpm

### Steps

```bash
# 1. Clone or unzip the project
cd zakaria-portfolio

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## 📁 Folder Structure

```
zakaria-portfolio/
├── app/
│   └── [locale]/            # Locale-specific pages (en, fr, ar)
│       ├── layout.tsx        # Root locale layout
│       └── page.tsx          # Main page with all sections
├── components/
│   ├── animations/           # Reusable animation wrappers
│   │   ├── Reveal.tsx        # Scroll-triggered reveal
│   │   └── Stagger.tsx       # Staggered children animation
│   ├── layout/
│   │   ├── Navbar.tsx        # Sticky animated navbar
│   │   └── Footer.tsx        # Footer
│   ├── sections/             # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ServicesSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── CustomCursor.tsx
│       ├── MagneticButton.tsx
│       ├── ParticleBackground.tsx
│       ├── ScrollProgressBar.tsx
│       ├── SectionHeader.tsx
│       └── SmoothScroll.tsx
├── data/
│   └── projects.json         # ← ADD PROJECTS HERE
├── hooks/
│   ├── useMousePosition.ts
│   └── useScrollProgress.ts
├── lib/
│   ├── i18n.ts               # next-intl config
│   └── utils.ts              # Utilities
├── locales/
│   ├── en/common.json        # English translations
│   ├── fr/common.json        # French translations
│   └── ar/common.json        # Arabic translations
├── public/
│   ├── images/
│   │   ├── zakaria-profile.jpg   # ← YOUR PROFILE PHOTO
│   │   ├── logo.png              # ← YOUR LOGO
│   │   └── projects/             # ← PROJECT THUMBNAILS
│   └── files/
│       └── zakaria-cv.pdf        # ← YOUR CV
└── styles/
    └── globals.css           # Global styles & CSS variables
```

---

## 🖼️ How to Add / Replace Images

### Profile Photo
1. Place your photo at: `public/images/zakaria-profile.jpg`
2. Recommended size: **600×700px** or **1:1 ratio**
3. Format: JPG, PNG, or WebP

### Logo
1. Place your logo at: `public/images/logo.png`
2. Recommended size: **80×80px**
3. Transparent PNG preferred

### Project Thumbnails
1. Place images in: `public/images/projects/`
2. Naming: `project-1.jpg`, `project-2.jpg`, etc.
3. Recommended size: **800×600px** (4:3 ratio)

---

## 🎬 How to Add Videos

Place video files in: `public/videos/`

Then in `data/projects.json`, reference them as:
```json
{
  "media": "/videos/my-video.mp4"
}
```

To use a video in the project modal, update `ProjectModal` in `ProjectsSection.tsx` to detect `.mp4` extension and render a `<video>` tag instead of `<Image>`.

---

## 📋 How to Add New Projects

Edit `data/projects.json`:

```json
[
  {
    "id": 9,
    "title": "My New Project",
    "category": "Video Editing",
    "description": "Description of the project...",
    "thumbnail": "/images/projects/project-9.jpg",
    "media": "/images/projects/project-9.jpg",
    "tools": ["CapCut", "InShot"],
    "year": "2024"
  }
]
```

**Available categories:**
- `Video Editing`
- `Design`
- `Presentations`
- `Personal Branding`

Each project automatically appears in the portfolio gallery with filtering.

---

## 🌍 How to Edit Translations

### English
Edit: `locales/en/common.json`

### French
Edit: `locales/fr/common.json`

### Arabic
Edit: `locales/ar/common.json`

Arabic automatically enables **RTL** direction.

### Adding New Language
1. Create: `locales/de/common.json` (copy from `en`)
2. Add `"de"` to the `locales` array in `middleware.ts`
3. Add `"de"` to `generateStaticParams()` in `app/[locale]/layout.tsx`
4. Add `de: "DE"` to `localeLabels` in `components/layout/Navbar.tsx`

---

## ✏️ How to Change Text Content

### Hero section text
- Edit `locales/en/common.json` → `"hero"` object
- Change `title`, `subtitle`, `cta1`, `cta2`

### About bio
- Edit `locales/en/common.json` → `"about.bio"`
- Do the same for `fr` and `ar`

### Services descriptions
- Edit `locales/en/common.json` → `"services.items"`

### Contact info
- Social links: `components/layout/Footer.tsx` and `components/sections/ContactSection.tsx`
- Email: search for `zaki200615@gmail.com` and replace

---

## 📄 CV Download

1. Place your PDF at: `public/files/zakaria-cv.pdf`
2. The "Download CV" button in the navbar links to this file automatically

---

## 🎨 How to Change Colors / Theme

Edit `styles/globals.css`:

```css
:root {
  --purple-neon: #a855f7;    /* Main accent */
  --purple-glow: #7c3aed;    /* Darker purple */
  --red-accent: #dc2626;     /* Red accent */
  --bg: #050508;             /* Background */
}
```

Edit `tailwind.config.ts` for Tailwind utility classes.

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect GitHub repo at vercel.com
```

### Environment Variables
No environment variables required for basic setup.

### Build for Production

```bash
npm run build
npm run start
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Width |
|---|---|
| Mobile | < 768px |
| Tablet | 768px – 1024px |
| Desktop | > 1024px |

Custom cursor is hidden on mobile. Touch interactions are fully supported.

---

## 🔧 npm Commands

```bash
npm run dev       # Start dev server at localhost:3000
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

---

## 🎭 Animation System

| Component | Usage |
|---|---|
| `<Reveal>` | Fade+slide in on scroll |
| `<Stagger>` + `<StaggerItem>` | Staggered children reveal |
| `<MagneticButton>` | Magnetic cursor pull |
| `<ParticleBackground>` | Animated particle canvas |
| `<ScrollProgressBar>` | Top progress indicator |
| `framer-motion` | Page transitions, hover |
| `Lenis` | Buttery smooth scroll |

---

## 💡 Tips

- **Add your real photo** — the placeholder SVG shows initials as fallback
- **Add real project thumbnails** — dramatic improvement in appearance
- **Upload your actual CV** — the download button is ready
- **Customize colors** — the purple/red theme is fully customizable
- **Add Google Analytics** — add tracking to `app/[locale]/layout.tsx`

---

*Built with passion for Zakaria Boubkeraoui.*
