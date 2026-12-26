# Clinic Landing Page — Free Bilingual Template

A **free, open-source** bilingual patient landing page template built with **Astro**, **TypeScript**, and **plain CSS**. Anyone is free to use, modify, share, and deploy it for any clinic or project under the [MIT License](LICENSE).

- **Arabic (default, RTL):** `/`
- **English (LTR):** `/en/`

Both languages compile to separate static HTML pages with `hreflang` links for search engines. Ready to deploy on **Cloudflare Workers & Pages** or any static host.

> See [`README.txt`](README.txt) for the full plain-text documentation, specs, launch checklist, and rating.

## Screenshots

| Arabic (RTL — Desktop) | English (LTR — Desktop) |
| :---: | :---: |
| ![Arabic desktop preview](docs/screenshots/preview-ar-desktop.png) | ![English desktop preview](docs/screenshots/preview-en-desktop.png) |

| Arabic (RTL — Mobile 390px) | Full Page Overview |
| :---: | :---: |
| <img src="docs/screenshots/preview-ar-mobile.png" alt="Arabic mobile preview" width="260" /> | <details><summary>Click to expand full page screenshot</summary><img src="docs/screenshots/preview-ar-full.png" alt="Full page Arabic preview" width="520" /></details> |

## Project Structure

```text
├── astro.config.mjs           # Astro static config + i18n routing (ar default, en at /en/)
├── LICENSE                    # MIT License (free for anyone to use)
├── public/
│   ├── favicon.png            # Sample transparent logo favicon
│   ├── fonts/                 # Self-hosted Almarai font files (OFL)
│   └── images/                # Compressed card illustrations (528x456)
│       ├── devices.jpg
│       ├── doctors.jpg
│       ├── logo.png
│       └── pharmacy.jpg
└── src/
    ├── data/clinic.ts         # Single editable file for brand, WhatsApp, hours, doctors, copy, FAQ
    ├── styles/global.css      # Design tokens, RTL/LTR rules, smooth animations, reduced motion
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
npm run dev            # Local dev server
npm run dev -- --host  # Preview on your phone over local Wi-Fi
npm run build          # Builds static HTML into dist/
npm run preview        # Preview the production build locally
```

## Deploy to Cloudflare (Free)

1. Fork or clone this repository to your own GitHub account.
2. In the Cloudflare dashboard, go to **Workers & Pages** → **Create application** and connect your repo.
3. Build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Every push rebuilds and updates the live site automatically.
5. Once you have a domain:
   - Add it as a custom domain in Cloudflare.
   - Uncomment and set `site` in `astro.config.mjs` so canonical and `hreflang` URLs use the full domain.

## Customize Before Launch

Edit [`src/data/clinic.ts`](src/data/clinic.ts) to replace the sample data:

- `CLINIC.brandAr` / `CLINIC.brandEn`
- `CLINIC.whatsappNumber` (digits only, country code + number)
- `CLINIC.phoneDisplay` and remove `phoneNote`
- `CLINIC.address.name`, `CLINIC.address.line`, and `CLINIC.mapUrl`
- `CLINIC.hours`
- `DOCTORS` (real names, specialties, days, hours, short bios)
- Replace `public/images/logo.png` and `public/favicon.png` with your own logo
- Update `astro.config.mjs` with your registered domain (`site: 'https://...'`)

## Template Rules

- No patient login, accounts, forms, or backend.
- Booking happens through WhatsApp with pre-filled messages.
- No prices listed; FAQ directs patients to ask on WhatsApp.
- Arabic first (`/`), complete English version (`/en/`).
- No invented reviews, ratings, certifications, or real-looking phone numbers.
- No connection to any clinic management system or patient data.
- Smooth, GPU-friendly animations with full `prefers-reduced-motion` support and accessible dialogs (Escape close, focus trap, focus return).

## License

Free and available for anyone to use under the [MIT License](LICENSE). Fonts (`Almarai`, `Manrope`) are under the SIL Open Font License (`public/fonts/LICENSES.txt`).
