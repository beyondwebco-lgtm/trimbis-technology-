# Trimbis Technology Private Limited — Corporate Website

Enterprise-grade, fully responsive static corporate website for **TRIMBIS TECHNOLOGY PRIVATE LIMITED** (`TRIMBIS TECHNOLOGY`).

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, Motion for React, and Lucide React, configured for static HTML export (`output: "export"`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Static Build

```bash
npm run build
```

The deployable static website is generated in the `/out` directory, including all 14 routes, `sitemap.xml`, `robots.txt`, and optimized WebP photography inside `/out/images`.

## Configuration

Centralized configuration lives in:

- `src/config/site.ts` — Legal identity, CIN, registered office, navigation, SEO defaults, and configurable contact/social channels.
- `src/data/services.ts` — All six service areas, capabilities, benefits, delivery phases, related services, and per-service SEO metadata.
- `src/data/company.ts` — Highlights, core values, Why Trimbis differentiators, and market principles.

### Optional Environment Variables

Set these at build time in Vercel or Cloudflare Pages (or a local `.env.local` file):

```env
NEXT_PUBLIC_SITE_URL=https://trimbistechnology.com
NEXT_PUBLIC_CONTACT_EMAIL=
NEXT_PUBLIC_CONTACT_PHONE=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_BUSINESS_HOURS=
NEXT_PUBLIC_FORM_ENDPOINT=
NEXT_PUBLIC_SOCIAL_LINKEDIN=
NEXT_PUBLIC_SOCIAL_X=
NEXT_PUBLIC_SOCIAL_FACEBOOK=
NEXT_PUBLIC_SOCIAL_INSTAGRAM=
```

> **Note:** Until `NEXT_PUBLIC_FORM_ENDPOINT` (e.g., Formspree, Web3Forms, Basin) or `NEXT_PUBLIC_WHATSAPP_NUMBER` is set, the enquiry form explicitly displays a static-site integration notice and lets visitors copy their formatted enquiry summary rather than simulating a fake submission.

## Deployment

### Vercel

1. Push the repository to GitHub / GitLab / Bitbucket.
2. Import the project in Vercel.
3. Keep the default Next.js preset (or set Build Command to `npm run build` and Output Directory to `out`).
4. Add any optional `NEXT_PUBLIC_*` environment variables and deploy.

### Cloudflare Pages

1. Connect the repository in **Workers & Pages → Create → Pages**.
2. Configure:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
3. Add any optional `NEXT_PUBLIC_*` environment variables and deploy.

## Pre-Launch Review Checklist

- Replace placeholder geometric wordmark in `src/components/shared/BrandMark.tsx` when the official logo asset is available.
- Configure live contact channels and `NEXT_PUBLIC_FORM_ENDPOINT` / `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- Review and obtain legal approval for `/privacy-policy/` and `/terms-and-conditions/` drafts before removing the draft notice banners.
- Verify `NEXT_PUBLIC_SITE_URL` matches the final production domain so canonical tags, Open Graph URLs, `sitemap.xml`, and `robots.txt` reference the live domain.
