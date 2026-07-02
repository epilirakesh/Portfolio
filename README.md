# Rakesh Rajarao Epili — Portfolio

A premium, fully responsive personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Customize your content

Everything personal lives in two folders — you should never need to edit a component to update text:

- `src/constants/config.js` — name, role, tagline, typing-role list, contact details (email, phone, location, LinkedIn, Instagram), and nav links. **Update your real email/phone/social links here.**
- `src/data/*.js` — one file per section: `about.js`, `journey.js`, `education.js`, `leadership.js`, `skills.js`, `projects.js`, `misc.js` (certifications, achievements, currently learning, beyond engineering, photography categories, stats).

## Wiring up the contact form

The contact form in `src/sections/Contact.jsx` is EmailJS-ready. To connect it:

1. `npm install @emailjs/browser`
2. Import it and call `emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY)` inside `handleSubmit`, in place of the current placeholder logic.

## Adding real images

Portrait, project screenshots, and gallery photos currently use styled placeholders (gradient panels with labels) so the layout works before you have final assets. Drop images into `src/assets/`, import them, and swap them into `Hero.jsx`, `Projects.jsx`, `BeyondEngineering.jsx`, and the photography grid.

## Structure

```
src/
  assets/        images (add your own)
  components/    shared UI: Navbar, GlassCard, Button, ProjectCard, etc.
  sections/      one component per page section (Hero, About, Journey, ...)
  layouts/       MainLayout (Navbar + Footer wrapper)
  hooks/         useTheme, useActiveSection, useCountUp
  constants/     config.js — personal info & nav
  data/          content arrays per section
  utils/         motion.js — shared Framer Motion variants
  styles/        index.css — Tailwind v4 theme tokens & global styles
```

## Theme

Dark mode is the default; the toggle in the navbar switches to light by adding a `.light` class on `<html>`, with the preference persisted in `localStorage`. Colors are defined once as CSS variables in `src/styles/index.css` under `@theme`, matching the requested palette (`#0F172A` background, `#1E293B` cards, `#38BDF8` primary accent, `#22C55E` secondary accent).
