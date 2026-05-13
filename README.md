# Alex Morgan | Lead Automation & Quality Engineer Portfolio

A professional SQA/SDET portfolio website with a **Command Center** aesthetic — built with Next.js 14 App Router, TypeScript, and Tailwind CSS.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/sqa-portfolio)

---

## Features

- **Hero Section** — Engineering-first headline with live status badges and key metrics
- **CI/CD Pipeline Stepper** — Animated 5-stage pipeline: Build → Unit Tests → Contract Tests → E2E Suite → Performance Gate
- **Frameworks Grid** — Technical proficiency across Web, API, Performance, and Infrastructure tooling
- **Live Execution Terminal** — Simulated Playwright test run with scrolling output and pass/fail lines
- **Project Case Studies** — 3 results-focused cards with measurable outcomes
- **Contact Section** — Terminal-style contact block with social links

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| Background | `#0f172a` | Page background |
| Surface | `#1e293b` | Cards, panels |
| Border | `#334155` | Dividers, card borders |
| Success Green | `#10b981` | Pass states, CTAs, accents |
| Execution Amber | `#f59e0b` | Active states, warnings |
| Primary Text | `#f8fafc` | Headings |
| Muted Text | `#64748b` | Descriptions, labels |

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

### Change the engineer name
Edit `app/layout.tsx` (metadata) and `components/HeroSection.tsx` (headline).

### Update case studies
Edit `components/CaseStudies.tsx` — modify the `CASE_STUDIES` array with your real project data.

### Update frameworks
Edit `components/FrameworksGrid.tsx` — modify the `CATEGORIES` array.

### Update contact links
Edit `components/ContactSection.tsx` and `components/Footer.tsx`.

## Tech Stack

- **Next.js 14** App Router
- **TypeScript** strict mode
- **Tailwind CSS** with custom design tokens
- **Lucide React** for icons
- **Vercel** for deployment

## One-Click Deploy

Click the button above or visit [vercel.com/new](https://vercel.com/new) and import this repository.
