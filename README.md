# أثر العود — Athar Al Oud

Arabic, right-to-left perfume storefront built with Next.js (App Router), Tailwind CSS v4, and `lucide-react`. Orders are confirmed directly via WhatsApp (single product or multi-item shopping bag).

## Features

- **34 real products across 5 collections**: Diamond, Tobacco, Musk, Gift Sets, and Selected.
- **Multi-item WhatsApp Shopping Bag**: Persistent bag drawer with quantity controls, total savings calculation, optional delivery details, and one-click formatted WhatsApp order message.
- **Favorites (Wishlist)**: Save and filter favorite perfumes directly on `/products`.
- **Interactive Scent Finder**: 3-step Arabic fragrance quiz recommending top matching perfumes by scent profile, occasion, and budget.
- **Visual Olfactory Pyramid**: Structured Top / Heart / Base notes on every perfume page with clickable note tags to discover matching fragrances.
- **Quick Search (`Ctrl/Cmd + K`) & Smart Catalog Filters**: Arabic-normalized + English search (`أ/إ/آ`, `ة/ه`, `ى/ي`), filter by collection, scent family, or favorites, and sort by best sellers, highest discount, or price.
- **SEO & Accessibility**: Static generation (`generateStaticParams`), `Product`, `BreadcrumbList`, `FAQPage`, and `Organization` JSON-LD, WCAG 2.1 contrast palette, and RTL bidi-safe formatting.

## Run locally

```bash
npm install
npm run dev
```

## Production configuration

- Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://atharaloud.eg`, no trailing slash) in your hosting environment so canonical URLs, sitemap, Open Graph tags, and WhatsApp product links point to the production domain.
- Brand channels, policies, and catalogue live in `lib/site.js`, `data/collections.js`, and `data/products.js`.
