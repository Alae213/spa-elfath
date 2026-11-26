# Setup Scratchpad

## What they told me in Phase 1
- platform: Website (company presentation / corporate site)
- stack preference: Next.js only
- hosting: Vercel
- needs data storage: No (v1 is a static single page)
- auth: No
- team size: Solo
- tools already chosen: Thmanyah font family (zip provided), HugeIcons (https://hugeicons.com/docs)
- budget: Not discussed yet
- brand color: #FFFFFF (white) — NOT green

## What I know about the idea (Phase 2+)
- core idea: Corporate presentation website for الفتح (El Fath), Algerian industrial conglomerate
- company: SPA (Société Par Actions) founded 1984, multi-sector industrial & construction
- primary user: Potential clients (B2B & B2C), partners, job seekers
- v1 scope: Single homepage

## Layout Structure
- Main container div > <header> + <main> + <footer>
- Header & footer in layout.tsx
- Flex only — NO CSS grid, NO tables

## Navbar Specs
- Background: pure black (#000000)
- Height: 68px
- Position: sticky top-0, z-[1100]
- Layout: flex items-center, nested justify-between
- Padding: px-4 mobile → md:px-12 desktop
- RTL layout
- Logo: "الفتح" + icon (right side in RTL)
- Nav links (center-right): الرئيسية, قطاعاتنا, منتجاتنا, مشاريعنا, التوظيف
- CTA left side: "نبذة عنا" = plain text link (no border), "اتصل بنا" = white bordered pill
- Mobile: hamburger menu, padding pt-8 pb-4 px-4, keeps sticky 68px height

## Hero Section Specs
- Height: h-[calc(100svh-68px)]
- Position: relative, overflow-hidden
- Background: placeholder #FFFFFF/12 (will be video cuts later)
- Content: absolute, centered (left-1/2 top-1/2 z-30)
- Rotating text: "أقوى [X] في الجزائر" with 6 variants
- Animation: old text slides DOWN + fade/blur, new text slides UP + fade/blur, 2s interval
- Animation library: Framer Motion
- Pagination dots: h-[6px], not selected = #FFF/12, selected = #FFF/56
- CTA buttons: NO borders at all
  - "اتصل بنا" = white filled pill (black text)
  - "نبذة عنا" = transparent/ghost pill (white text)
- Hero text: thmanyahDisplay, bold, text-shadow

## Design
- tone: Industrial, professional, dark theme
- design system: Dark bg, white brand, glassmorphism, pill buttons
- font: Thmanyah (thmanyahSans + thmanyahDisplay)
- layout constraint: FLEX ONLY
- icons: HugeIcons (external library)
- hard nos: No CSS grid, no tables, no hardcoded SVGs, no AI slop
