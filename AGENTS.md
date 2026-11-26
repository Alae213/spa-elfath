# Project Rules & Guidelines

## Design & Styling Rules
1. **No Borders**: Do not use CSS borders (`border`, `border-*`) on cards, containers, sections, or UI elements unless explicitly requested by the user. Rely on subtle background contrast, shadows, or spacing instead.
2. **Pure Flexbox Only**: Strictly use Flexbox (`flex`, `flex-col`, `flex-row`). Never use CSS Grid (`grid`) or HTML tables (`table`).
3. **Max Width for Sections**: All standard sections must use `max-w-6xl` (unless specified otherwise).
4. **Icons**: Use `@hugeicons/react` and `@hugeicons/core-free-icons`. Do not write hardcoded SVG icons.
5. **Brand Color**: Brand color is White (`#ffffff`), pure black background (`#000000`). No green brand color.
6. **Fonts**: Use Thmanyah font family (`thmanyahSans`, `thmanyahDisplay`) with Arabic RTL support (`dir="rtl"`).
7. **Confirmation**: Always ask the user questions using the `ask_question` tool to confirm before creating new components or making major architectural/styling decisions.
8. **CSS Classes & Styling Constraints**: Use only standard utility values/classes or existing classes defined in `src/app/globals.css`. Strictly NO arbitrary hardcoded values (e.g. `bg-[#171717]`, `rounded-[24px]`) and NO inline `style="..."` attributes (the only allowed exception is for the hero gradient overlay). Do NOT add new classes to `globals.css` now.

