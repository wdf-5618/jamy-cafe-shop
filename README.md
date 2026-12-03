# Jamy Cafe Shop — Frontend

A responsive cafe website built with React and Vite. It has a data-driven menu, visit information and an enquiry flow for customers who want to ask about a visit, gathering or order.

## Current frontend

- Responsive cafe website with mobile navigation.
- Story, menu, visit details, FAQ and enquiry sections.
- Menu items and categories are data-driven in \`src/content.js\`.
- Menu section shows an honest "menu update in progress" state while no verified menu is supplied.
- Visit address, phone and opening hours are deliberately blank until confirmed.
- Enquiry form prepares a visit / order enquiry; it does not confirm a reservation or take payment.
- Optional secure endpoint via \`VITE_CAFE_ENQUIRY_ENDPOINT\`.
- No browser storage of customer enquiry data.

## Run locally

Requires Node.js 22.12 or newer.

\`\`\`sh
npm install
npm run dev
\`\`\`

Production build:

\`\`\`sh
npm run build
npm run preview
\`\`\`

## Configure content

Edit \`src/content.js\` after receiving the cafe owner's approved information. Add the real menu items with unique \`id\`, \`name\`, \`category\`, \`description\`, \`priceLabel\` and optional approved \`image\`, \`imageAlt\` and \`dietaryNote\`. Only set \`menuPublished: true\` after every visible item, price, variant and availability statement is confirmed.

Do not publish allergen-free, vegetarian, vegan, halal or other dietary claims unless the cafe has verified the preparation process and cross-contact information. Confirm the currency, portion sizes and taxes/service charges too.

## Enquiry storage (Supabase)

The visit/order enquiry form writes to the dedicated `cafe_enquiries` table when the two environment variables below are configured:

```env
VITE_SUPABASE_URL=https://ekkidlmvckzakpkexqng.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Copy `.env.example` to `.env.local` for local development and add the project's publishable key. The key is designed for browser use. The app must never contain a Supabase secret/service-role key.

Row Level Security is enabled. The public role can insert valid café enquiries only; it cannot read, update or delete submissions. The schema migration is in `supabase/migrations/` and is synchronized across the three website repositories because they share one dedicated Supabase project.

A successful response means the enquiry was stored in Supabase. It does not send an email notification, confirm a reservation, accept an order or take payment. Without configuration, the form prepares copyable text and explicitly says nothing was sent, stored, reserved or charged.

Before public launch, add bot/spam protection, confirm the café's privacy notice and retention rules, configure authorised staff access to submissions, and verify the menu, prices, allergens and business details.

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
