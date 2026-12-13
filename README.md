# GROVIA — Smart Grocery Shopping Platform

A mobile-friendly grocery storefront with a customer basket, online order submission, WhatsApp order handoff, and a shopkeeper dashboard.

## Files
- `index.html` — customer storefront
- `shopkeeper.html` — shopkeeper sign-in and product management
- `orders.html` — shopkeeper order list/status updates
- `style.css` — responsive design
- `js/config.js` — Supabase and WhatsApp configuration
- `js/customer.js` — catalogue, basket and order flow
- `js/shopkeeper.js` — product management
- `js/orders.js` — order management
- `images/` — individual product photos
- `supabase/schema.sql` — database tables and starter products

## 1. Create Supabase project (free tier)
1. Create a project at https://supabase.com/.
2. In the project dashboard open SQL Editor > New query.
3. Paste all of `supabase/schema.sql` and click Run.
4. Open Project Settings > API (or Connect) and copy the Project URL and anon/public key.
5. In `js/config.js`, replace `PASTE_YOUR_SUPABASE_PROJECT_URL_HERE` and `PASTE_YOUR_SUPABASE_ANON_KEY_HERE`.
6. Replace `91XXXXXXXXXX` with the shopkeeper WhatsApp number including country code, without `+`.
7. In Supabase Authentication > Users, create the shopkeeper user with email and password. Do not expose or share the password.

## 2. Important security note
Use only the Supabase anon/public key in `js/config.js`. Never put the `service_role` key in browser code. The starter SQL gives authenticated users shopkeeper privileges. Only create accounts for trusted shopkeepers. For production, restrict shopkeeper access further using a dedicated staff table/role and server-side controls.

## 3. Publish with GitHub Pages
GitHub Pages is fine for a demo, college project and non-commercial informational site. GitHub's terms limit use of Pages as a free hosting service for online businesses/e-commerce or commercial transactions. If GROVIA is used for actual commercial ordering, use a free-tier static host whose terms allow that use, while keeping this repository on GitHub.
1. Create a GitHub repository named `grovia-store`.
2. Upload the contents of this folder (not the enclosing folder itself) to the repository root.
3. In Settings > Pages, select Deploy from a branch, `main`, `/(root)`, then Save.
4. Wait for deployment and open the Pages URL shown by GitHub.

## 4. QR code
After publishing, copy the customer storefront URL (the `index.html` page root). Generate a QR code for that exact URL using a reputable free QR generator, download it and print it for the shop. Test it with a phone before printing.

## 5. Before using with real customers
- Change all sample prices and stock to the shop's real current values.
- Verify every product photo matches the actual item and package.
- Test with a dummy order.
- Test WhatsApp number and online order submission.
- Confirm local pickup/delivery arrangements with the shopkeeper.
- Add appropriate privacy/terms and contact information.
- Understand that customer order details are stored in Supabase; protect access and follow applicable privacy requirements.

## Notes
- Starter product prices are examples only, not verified market prices.
- This is a functional starter project, not a certified production commerce system. It does not process card/UPI payments; payment can be arranged directly with the shop.
- Supabase free tier has quotas and may pause inactive projects. Check the current plan limits before launch.
