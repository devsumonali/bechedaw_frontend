# Bechedaw.com

Bechedaw is a marketplace for buying and selling second-hand goods in Bangladesh. Buyers find reviewed listings and pay through SSLCommerz, sellers manage their items and sales, and admins keep the marketplace safe.

The API lives in the [bechedaw_backend](https://github.com/devsumonali/bechedaw_backend) repository.

- **Live website:** https://bechedaw-frontend-three.vercel.app
- **Live API:** https://bechedaw-backend-ochre.vercel.app

## Test accounts

Run `npm run seed` in the backend to create these accounts with sample data.

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@bechedaw.demo` | `Bechedaw123` |
| Seller | `seller@bechedaw.demo` | `Bechedaw123` |
| User | `user@bechedaw.demo` | `Bechedaw123` |

## Features

**Everyone**

- Home page with live categories, featured listings, and buyer reviews
- Search, category, price, condition, and location filters, with sorting and pagination on the server
- Listing pages with a photo gallery, seller rating, reviews, and similar items
- Bechedaw Assistant, which finds live listings from a plain sentence
- Email and password accounts that stay signed in, optional Google sign-in, and password reset

**Buyers**

- Checkout through SSLCommerz, with the payment held until delivery
- Orders with a timeline, delivery confirmation, reviews, refund requests, and PDF receipts
- Wishlist with price-drop notifications, payment history, and spending charts
- Seller application with an identity document, and its review status

**Sellers**

- Listings with up to six photos; an admin checks each one before it goes live
- Sales with buyer and delivery details, and shipped and delivered steps
- Revenue, sales, listing, and view charts
- Everything a buyer can do

**Admins**

- Marketplace totals and monthly trends
- User bans and promotion, seller applications, and seller suspension
- Listing approval, featuring, and removal
- Category management, order and transaction search, refunds, payouts, and review removal

## Run locally

Start the API first; its README explains how. Then:

```bash
npm install
cp .env.example .env
npm run dev
```

The site opens at `http://localhost:3000`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | API address, `http://localhost:4000` on your computer, or `same-origin` in production |
| `BACKEND_URL` | Production only: the deployed API address that receives `/api/*` requests |

## Deploy

1. Deploy the API and note its address.
2. Deploy this project with `NEXT_PUBLIC_API_URL=same-origin` and `BACKEND_URL` set to the API address.
3. In the API settings, set `BETTER_AUTH_URL` and `FRONTEND_ORIGIN` to the website address, and `API_PUBLIC_URL` to the API address.

## Source organization

| Folder | Contents |
| --- | --- |
| `src/app` | Routes |
| `src/screens` | Public pages |
| `src/(auth)/auth` | Sign-in, registration, and password screens |
| `src/(dashboard)/dashboard` | `user`, `seller`, and `admin` screens, and what they share |
| `src/components` | `ui` building blocks, home sections, listing cards, and site header and footer |
| `src/services`, `src/hooks`, `src/providers` | API requests, data hooks, and the session |
| `src/lib` | Formatting, images, types, and the site contact details in `site.ts` |

## Main packages

next, react, tailwindcss, daisyui, motion, recharts, sonner, react-icons, typescript

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start with reload on change |
| `npm run build` then `npm start` | Build and run the production site |
| `npm run lint` | Check the code |
