# Bechedaw.com

Bechedaw.com is a community marketplace for buying and selling pre-owned goods in Bangladesh. This phase implements the shared site header and footer and the responsive homepage using the supplied Stitch design export and design system.

## Run locally

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_API_URL` in `.env.local` if the API is not at `http://localhost:4000`. Copy `.env.example` to `.env.local` to use the local default.

## Homepage features

- Marketplace search by product name and location, plus category selection
- Six category cards and featured listings loaded through the Express API
- Featured listing cards with product image, description, price, category, condition, location, rating, wishlist toggle, and details link
- Listing skeleton and no-results states
- Seller CTA, four-step marketplace guide, trust indicators, platform benefits, AI assistant preview, and API-fed testimonials
- Responsive navigation and newsletter UI

## Project status

- Local URL: `http://localhost:3000`
- Live URL: Not deployed
- Test credentials: Not configured
- Payment integration: Deferred to the final development phase

## Main packages

- Next.js 16, React 19, TypeScript
- Tailwind CSS 4 with the PostCSS integration
