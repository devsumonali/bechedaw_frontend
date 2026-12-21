# Bechedaw.com

Bechedaw.com is a community marketplace for buying and selling pre-owned goods in Bangladesh. The current phase includes the responsive homepage, account sign-in/registration, and the role-protected admin console.

## Run locally

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_API_URL` in `.env.local` if the API is not at `http://localhost:4000`. Copy `.env.example` to `.env.local` to use the local default.

Start the Express API separately after copying `backend/.env.example` to `backend/.env` and adding your MongoDB connection string and auth secret. Set `ADMIN_EMAIL` to the email you will use on the registration form to provision the first admin account. Google OAuth keys are optional.

## Homepage features

- Marketplace search by product name and location, plus category selection
- Six category cards and featured listings loaded through the Express API
- Featured listing cards with product image, description, price, category, condition, location, rating, wishlist toggle, and details link
- Listing skeleton and no-results states
- Seller CTA, four-step marketplace guide, trust indicators, platform benefits, AI assistant preview, and API-fed testimonials
- Responsive navigation and newsletter UI
- Email/password registration and login with buyer/seller role choice, profile image, password checks, and persistent Better Auth sessions
- Responsive admin sidebar with URL-based active state and MongoDB-backed Overview, Users, Sellers, Listings, Categories, Orders, Transactions, and Reviews pages

## Project status

- Local URL: `http://localhost:3000`
- Live URL: Not deployed
- Test credentials: Create accounts through `/register`; the email configured as `ADMIN_EMAIL` receives the admin role
- Payment integration: Deferred to the final development phase

## Source organization

- `src/app` contains Next.js App Router entry points and URL routing.
- `src/components/home` contains reusable homepage sections; `src/components/shared` contains shared site UI.
- `src/screens` contains composed page views, `src/auth` contains authentication views, and `src/dashboard/{buyer,seller,admin}` contains role-specific dashboard UI.
- `src/layouts`, `src/services`, and `src/hooks` contain shared layouts, API/auth requests, and session behavior.
- Static images stay in `public/images`, which is Next.js's public asset location.

## Main packages

- Next.js 16, React 19, TypeScript
- Tailwind CSS 4 with the PostCSS integration
