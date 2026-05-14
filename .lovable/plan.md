# Jubra Educational Consults — Website Plan

A modern, animated marketing + shop site in red, navy blue, and white. Static catalog and blog. Cart with WhatsApp checkout. No accounts, no backend.

## Pages (TanStack routes)

- `/` Home — hero, class-level highlights, featured products, testimonials, CTA
- `/about` — story, mission, team, why choose us
- `/shop` — product grid with filters (class level: Baby Class → P7; type: Workbooks, Exams, Holiday Packages)
- `/shop/$productId` — product detail with add-to-cart
- `/cart` — line items, quantities, totals, WhatsApp checkout button
- `/blog` — list of education tips & news
- `/blog/$slug` — article view
- `/contact` — contact info, map embed, contact form (mailto)
- `/faq` — common questions
- 404 (already exists)

Each route gets unique `head()` metadata (title, description, og tags).

## Design system

- Palette in `src/styles.css` using oklch:
  - `--primary` red, `--secondary` navy blue, white background, navy foreground
  - Dark variant included
- Glassmorphism utility tokens: `--glass-bg`, `--glass-border`, `--glass-blur`, plus a `.glass` helper class (backdrop-blur, translucent bg, subtle border, soft shadow)
- Gradient tokens (red→navy) for hero accents
- Typography: clean sans (Inter via Google Fonts) with bold display weights
- Animations: fade-in, slide-up, scale-in, stagger on scroll (Intersection Observer hook); hover-scale on cards; smooth page transitions

## Layout

- Desktop: glass top navbar (sticky, blurs on scroll) with logo + links + cart icon (badge count)
- Mobile: hidden top nav; instead a **fixed bottom navigation bar** with glassmorphism, 5 items using Lucide icons: Home, Shop, Cart (with badge), Blog, Contact. Active item highlighted in red with subtle scale animation.
- Footer: brand, quick links, contact, socials

## Cart (WhatsApp checkout)

- Cart state in `localStorage` via a lightweight `useCart` hook + React context
- Add to cart from product cards/detail; quantity controls; remove; clear
- Checkout button builds a formatted message:
  ```
  Hello Jubra, I'd like to order:
  - 2x P5 Math Workbook (UGX 30,000)
  - 1x Holiday Package P3 (UGX 20,000)
  Total: UGX 80,000
  ```
  and opens `https://wa.me/<number>?text=<encoded>`
- WhatsApp number stored as a constant in `src/lib/site-config.ts` (placeholder, easy to edit)

## Sample data

- `src/data/products.ts` — ~24 products across classes (Baby, Top, P1–P7) and types (Workbook, Exam, Holiday Package), with title, class, subject, price (UGX), description, cover image
- `src/data/blog.ts` — 4–6 articles with slug, title, excerpt, body (markdown-ish), cover, date
- Cover images generated via imagegen and saved under `src/assets/`

## Components

- `Navbar` (desktop glass top), `MobileBottomNav` (glass bottom)
- `ProductCard`, `ProductFilters`, `BlogCard`
- `CartDrawer` (optional quick view) + `CartProvider`
- `GlassCard`, `SectionHeading`, `AnimatedOnScroll` wrapper
- shadcn primitives: button, input, sheet, badge, separator, accordion (FAQ)

## Technical notes

- All routes under `src/routes/` (flat file naming). Layout wrapper in `__root.tsx` adds Navbar + MobileBottomNav + Footer + `<Outlet />`
- Cart context provided in `__root.tsx`
- All colors via semantic tokens — no hardcoded hex in components
- Mobile-first responsive; bottom nav only visible on `< md`; add `pb-20 md:pb-0` to page content so it's not hidden behind the bar
- SEO: per-route `head()`, semantic HTML, alt text, single H1 per page
- No Lovable Cloud, no payments integration, no auth

## Out of scope

- Real online payments
- Admin panel / CMS
- User accounts and order history persistence
- Real inventory tracking

After you approve, I'll build it end-to-end.