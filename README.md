# Octavionus Chandra — Backend Developer Portfolio

Clean React + TypeScript portfolio built from resume data for freelance backend engineering, intentionally shipped with **zero animations or transitions** so you can design and attach animations block-by-block.

## Modular Block Structure

Each major portfolio section lives in `src/blocks/` and exposes a `data-block` attribute on its root element (plus `data-card` on repeatable cards) for targeted animation hooks:

- `src/blocks/HeaderBlock.tsx` (`data-block="header"`) — Navigation & system-aware light/dark theme toggle
- `src/blocks/HeroBlock.tsx` (`data-block="hero"`) — Freelancer headline, summary, CTAs, and `engineer.profile` spec panel
- `src/blocks/ServicesBlock.tsx` (`data-block="services"`) — Freelance backend service offerings (`01`–`04`)
- `src/blocks/SystemsBlock.tsx` (`data-block="systems"`) — Production systems & backends with technology filter buttons
- `src/blocks/ExperienceBlock.tsx` (`data-block="experience"`) — Chronological work experience timeline
- `src/blocks/SkillsBlock.tsx` (`data-block="skills"`) — Categorized technical stack & tooling
- `src/blocks/CredentialsBlock.tsx` (`data-block="credentials"`) — Education, ICPC honor, and organization leadership
- `src/blocks/ContactBlock.tsx` (`data-block="contact"`) — Direct freelance inquiry & one-click copy actions
- `src/blocks/FooterBlock.tsx` (`data-block="footer"`) — Footer metadata

All content is centralized in `src/data/resume.ts`.

## Scripts

```bash
npm install
npm run dev
npm run build
```
