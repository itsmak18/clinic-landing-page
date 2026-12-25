# Alwateen Clinic (الوتين) — Patient Landing Page

Static bilingual patient landing page built with **Astro**, **TypeScript**, and **plain CSS**, ready to host on **Cloudflare Workers** (or Pages).

- **Arabic (default, RTL):** `/`
- **English (LTR):** `/en/`

Both languages compile to separate static HTML pages with `hreflang` links for search engines.

## Project Structure

```text
├── astro.config.mjs           # Astro static config + i18n routing (ar default, en at /en/)
├── public/
│   ├── favicon.svg            # Clinic logo mark
│   ├── fonts/                 # Self-hosted Almarai font files (OFL)
│   └── images/                # Compressed card illustrations (528x456)
│       ├── devices.jpg
│       ├── doctors.jpg
│       └── pharmacy.jpg
└── src/
    ├── data/clinic.ts         # Single editable file for WhatsApp, hours, doctors, copy, FAQ
    ├── styles/global.css      # Approved Version 3 styles, RTL/LTR rules, reduced motion
    ├── layouts/BaseLayout.astro
    ├── components/LandingPage.astro
    ├── scripts/interactions.ts
    └── pages/
        ├── index.astro        # Arabic (/)
        └── en/index.astro     # English (/en/)
```

## Local Development

```bash
npm install
npm run dev       # Dev server (check on phone using your local network IP)
npm run build     # Builds static HTML into dist/
npm run preview   # Preview the production build locally
```

## Deploy to Cloudflare

1. Push this repository to a **private GitHub repository**.
2. In the Cloudflare dashboard, go to **Workers & Pages** → **Create application** and connect the GitHub repo.
3. Build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Every push to GitHub automatically rebuilds and updates the live site.
5. Once you register the final domain in Cloudflare (e.g. `alwateenclinic.com`):
   - Add it as a custom domain in the Cloudflare Worker settings.
   - Uncomment and set `site` in `astro.config.mjs` so canonical and `hreflang` URLs use the full domain.

## Before Launch — Replace Sample Data

Edit [`src/data/clinic.ts`](src/data/clinic.ts) to replace placeholders:

- `CLINIC.whatsappNumber` (digits only, country code + number)
- `CLINIC.phoneDisplay` and remove `phoneNote`
- `CLINIC.address.line` and `CLINIC.mapUrl`
- `CLINIC.hours`
- `DOCTORS` (real names, specialties, days, hours, short bios, languages)
- Update `astro.config.mjs` with the registered domain (`site: 'https://...'`)

## Approved Build Rules

- No patient login, accounts, forms, or backend.
- Booking happens strictly through WhatsApp with pre-filled messages.
- No prices on the site; FAQ directs patients to ask on WhatsApp.
- No CT scan listed (not offered).
- Arabic first (`/`), complete English version (`/en/`).
- No invented reviews, ratings, certifications, or real-looking phone numbers.
- No connection to the clinic management system (MediCore/Clinic-Hub) or patient data.
- Full `prefers-reduced-motion` support and accessible dialogs (Escape close, focus return, focus trap).

## Open Launch Items

- Final domain selection and registration on Cloudflare.
- Country-specific health advertising and privacy requirements review.
- Privacy notice (WhatsApp carries patient details) and "not for emergencies" line if desired.
- Social share preview image (`og:image`).
- Google Business Profile setup with the Arabic clinic name.
