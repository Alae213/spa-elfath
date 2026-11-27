# Project Context & Agent Rules

## Overview
- **Project**: SPA El Fath (شركة الفتح) — Official corporate website.
- **Company**: Algerian industrial group (foam, mattresses, synthetic wool/fibers, plastic recycling, civil works).
- **Stack**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, `@hugeicons/react`.
- **Locale**: Arabic RTL (`dir="rtl"`, `lang="ar"`). Custom fonts: Thmanyah Sans & Display (`public/fonts/`).

## Writing Style
- Follow the `unslop` skill instructions for all writing and text generation: keep language direct, plain, and free of AI buzzwords or filler patterns.

## Development Conventions
1. **Modular Components**: One file per component/section; keep files focused and under 200 lines where possible.
2. **Strict TypeScript**: Explicit props interfaces on all components; no `any`.
3. **Client Component Minimization**: Keep components as Server Components by default; use `"use client"` only when hooks, state, or Framer Motion animations are strictly needed.
4. **No Overengineering**: Write straightforward, maintainable code. Do not add unnecessary abstractions, premature utilities, or complex layers.
5. **Event Handlers**: Inline handlers preferred over detached helper functions when handling simple events.
6. **Confirmation**: Always ask questions using the `ask_question` tool to confirm before creating new components or making major architectural/styling decisions.

## Design & Styling Constraints (CRITICAL)
1. **Defined CSS Classes Only**: Use only classes defined in `src/app/globals.css` and standard utility values. Strictly NO generic or arbitrary hardcoded values (e.g. `bg-[#171717]`, `rounded-[24px]`).
2. **No Inline Styles**: Strictly NO inline `style="..."` attributes (the only allowed exception is for the hero gradient overlay).
3. **No Borders**: Do NOT use CSS borders (`border`, `border-*`) on cards, containers, sections, or UI elements unless explicitly requested. Rely on background contrast, shadows, or spacing.
4. **Pure Flexbox Only**: Strictly use Flexbox (`flex`, `flex-col`, `flex-row`). Never use CSS Grid (`grid`) or HTML tables (`table`).
5. **Icons**: Use `@hugeicons/react` and `@hugeicons/core-free-icons`. Do not write hardcoded SVG icons.
6. **Brand Color**: Brand color is White (`#ffffff`), pure black background (`#000000`). No green brand color.
7. **Fonts**: Use Thmanyah font family (`thmanyahSans`, `thmanyahDisplay`) with Arabic RTL support (`dir="rtl"`).
8. **Section Max Width**: All standard sections must use `max-w-6xl` (unless specified otherwise).
