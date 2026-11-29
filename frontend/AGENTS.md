# Frontend Agent Guidelines & UI Rules — ChampaWeb

This document sets mandatory guidelines for all AI agents working within the `frontend/` directory.

---

## 1. Strict Iconography & Anti-AI Cliché Rule

> [!IMPORTANT]
> **No AI Cliché Icons**:
> - **DO NOT USE** icons traditionally associated with AI generation, magic sparkles, or chatbot placeholders:
>   - `Sparkles`, `Stars`, `Wand`, `Wand2`, `Bot` (from `lucide-react` or raw `<svg class="lucide lucide-sparkles lucide-stars ...">`).
> - **Never** place `Sparkles` or starburst icons next to section headers, pill tags, badges, buttons, feature items, or modal headers.
> - **Alternative**: Rely on clean typography, subtle border/badge styling, or authentic domain/cultural icons (e.g., `Compass`, `MapPin`, `Landmark`, `ShieldCheck`, `BookOpen`, `History`, `Calendar`).

---

## 2. Design System & Cultural Alignment

- **Brand Aesthetic**: Warm earth tones, terracotta, deep indigo, forest green, natural stone textures reflecting authentic Champa cultural heritage.
- **Terminology**: Use authentic cultural names (*Palei*, *Thang*, *Baoh Dana*, *Ging*, *Sukur*) rather than generic filler copy.
- **Styling**: Use Tailwind CSS utility classes and `cn()` helper from `@/lib/utils`.

---

## 3. Frontend Quality & Verification

Before reporting frontend tasks as complete:
1. `npm run build --prefix frontend` (`tsc -b && vite build`) must pass without TypeScript errors.
2. `npm run lint --prefix frontend` (`eslint .`) must not introduce new lint errors.
