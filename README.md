# Winsora Trading

Premium marketing website for **Winsora Trading**, a Dubai-based fresh food importing and distribution company.

Built with React, Vite, TypeScript, Tailwind CSS, GSAP (ScrollTrigger), and Lucide React.

## Quick start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Project structure

```
src/
  components/     Section and layout components
  data/content.ts Editable brand copy, categories, placeholders
  hooks/          Shared React hooks
  lib/            Small utilities
  App.tsx         Page composition
public/images/    Local photography assets
```

## Updating business content

Edit `src/data/content.ts` to update:

- Brand name and tagline
- Navigation labels
- Product categories (add/remove freely)
- Sourcing journey steps
- Quality principles
- Contact placeholders
- Image paths and alt text

Do not invent certifications, supplier countries, customer counts, or contact details. Placeholders are intentional until verified.

## Enquiry form

The contact form validates on the client and includes a honeypot spam field.

Live submission requires an endpoint:

1. Copy `.env.example` to `.env`
2. Set `VITE_FORM_ENDPOINT` to your Formspree, Getform, or custom API URL
3. Restart the dev server

Without an endpoint, the form still validates but clearly explains that submission is not configured — it does not fake a successful send.

## Design system

Colour tokens are defined in `src/index.css` via Tailwind `@theme`, aligned with the official Winsora Trading logo:

- Royal Blue `#022493`
- Ocean Cyan `#0092C8`
- Signature Gold `#E5BB43`
- Warm Gold `#D19836`
- Midnight Navy `#0B1530`
- Cloud White `#F7F8FC`
- Pure White `#FFFFFF`

Typography uses **Plus Jakarta Sans**.

## Accessibility & motion

- Semantic landmarks and labelled form controls
- Keyboard-focusable navigation and CTAs
- `prefers-reduced-motion` respected for GSAP entrance and scroll effects
- Descriptive image alt text

## Images

Photography lives in `public/images/`. Replace assets as needed while keeping filenames or updating paths in `src/data/content.ts`.
