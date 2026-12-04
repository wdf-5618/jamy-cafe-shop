# Demo content and staff inbox — Jamy Cafe Shop

## Demo-only content

This repository currently contains synthetic sample menu items, illustrative prices, sample opening hours and a fictional preview address so the website can be reviewed as a complete design. The visible demo banner must remain enabled until the cafe approves every item. These are not the cafe's actual products, prices, ingredients, location or hours.

Sample staff reference email: \`cafe-admin@example.invalid\`. This address is intentionally non-deliverable and is not a Supabase account. Do not use it to sign in or expect email delivery.

## Staff inbox

Open the site footer and select **Staff access**. The sample inbox preview demonstrates the screen without reading or writing database records.

For live access:
1. Add \`VITE_SUPABASE_URL\` and \`VITE_SUPABASE_PUBLISHABLE_KEY\` to the site's runtime environment. The publishable key may be used in the browser; never use a secret or service-role key in frontend code.
2. Create/invite the cafe's real authorised staff user in Supabase Authentication.
3. In the Supabase SQL Editor, assign that Auth user's UUID to the \`cafe\` site key:

   \`\`\`sql
   insert into public.client_site_admins (user_id, site_key)
   select id, 'cafe'
   from auth.users
   where email = 'real-cafe-owner@example.com'
   on conflict do nothing;
   \`\`\`

4. The staff member signs in from the site's Staff access panel. The dashboard checks the assignment before loading the inbox; database RLS is the final access boundary.

The sample owner email above is a placeholder only. Do not create accounts with \`.invalid\` domains.

## Important launch gaps

- Email notifications are not configured. A stored enquiry does not automatically notify the cafe. A verified sender domain and email-provider API key are required before adding notifications.
- CAPTCHA and server-side rate limiting are not yet active.
- The website uses one shared Supabase project with separate tables and site-scoped row-level policies; it is not a separate database project for each client.
- Keep Vercel deployments paused until the owner approves the final content and release.
- Before launch, replace the sample menu, prices, address and hours; approve ingredients/allergen information; approve a privacy notice and retention policy; and test actual form submissions and staff access.
- A submitted visit/order enquiry is not a confirmed booking or order. Do not publish payment, delivery or allergen guarantees until the owner has approved those workflows.
