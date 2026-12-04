# Jamy Cafe Shop — Frontend

A responsive cafe website built with React and Vite. It has a data-driven menu, visit information and an enquiry flow for customers who want to ask about a visit, gathering or order.

## Current frontend

- Responsive cafe website with mobile navigation.
- Story, menu, visit details, FAQ and enquiry sections.
- Menu items and categories are data-driven in `src/content.js`.
- Menu section shows an honest "menu update in progress" state while no verified menu is supplied.
- Visit address, phone and opening hours are deliberately blank until confirmed.
- Enquiry form prepares a visit / order enquiry; it does not confirm a reservation or take payment.
- Supabase insert-only customer enquiry integration using `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
- No browser storage of customer enquiry data.

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Production build:

```sh
npm run build
npm run preview
```

## Configure content

Edit `src/content.js` after receiving the cafe owner's approved information. Add the real menu items with unique `id`, `name`, `category`, `description`, `priceLabel` and optional approved `image`, `imageAlt` and `dietaryNote`. Only set `menuPublished: true` after every visible item, price, variant and availability statement is confirmed.

Do not publish allergen-free, vegetarian, vegan, halal or other dietary claims unless the cafe has verified the preparation process and cross-contact information. Confirm the currency, portion sizes and taxes/service charges too.

## Enquiry storage (Supabase)

The visit/order enquiry form writes to the dedicated `cafe_enquiries` table when the two environment variables below are configured:

```env
VITE_SUPABASE_URL=https://ekkidlmvckzakpkexqng.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Copy `.env.example` to `.env.local` for local development and add the project's publishable key. The key is designed for browser use. The app must never contain a Supabase secret/service-role key.

Row Level Security is enabled. Public visitors can insert valid café enquiries only; they cannot read, update or delete submissions. Authenticated staff access is scoped through `client_site_admins` and the `cafe` site key. The migration is in `supabase/migrations/` and is shared across the three repositories because they use one dedicated Supabase project.

The site now includes a staff inbox screen with synthetic sample records for preview and a password sign-in flow for the authorised cafe account. The cafe owner account has not yet been created or assigned. Live inbox access requires a real Supabase Auth user and a trusted administrator to assign the `cafe` site key in `client_site_admins`. Email notifications are not configured. A successful response means the enquiry is stored in Supabase; it does not mean the cafe has been notified or that a reservation or order has been confirmed. Without the environment variables, the form prepares copyable text and explicitly says nothing was sent, stored, reserved or charged.

Before public launch, invite the cafe's authorised staff account, assign its `cafe` access, build/test the staff inbox, add bot/spam protection, publish an owner-approved privacy notice and retention policy, and verify the menu, prices, allergens and business details.

## Owner verification required before public launch

Official brand assets, menu, prices, currency, food photos, ingredients/allergen information, address, map, phone, email, opening hours, dine-in/takeaway/delivery rules, booking process and order cut-off times have not yet been confirmed. The graphics in this first version are original abstract illustrations, not photos of the cafe or its actual products.

## Quality checklist

- [x] Responsive layout and keyboard-accessible navigation.
- [x] Data-driven menu structure and verified-empty state.
- [x] Enquiry form validation and explicit not-connected status.
- [x] No false order acceptance, reservation or payment claims.
- [ ] Add owner-approved menu, prices and images.
- [ ] Verify address, contact details and business hours.
- [ ] Connect and test the secure enquiry endpoint.
- [ ] Confirm reservation/order and allergen policies before launch.
- [ ] Run browser/device testing with final business content.


## Demo preview and staff inbox

See [STAFF-ACCESS-AND-DEMO.md](./STAFF-ACCESS-AND-DEMO.md) for the sample-data notice, staff sign-in setup, owner assignment SQL and remaining production prerequisites. The public-facing preview is deliberately marked DEMO PREVIEW ONLY. Do not remove that banner or use its sample business data until the owner approves the replacement information.
