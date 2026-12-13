# India’s Got Ideas

Needs Node.js 18 or newer.

    npm install
    npm run dev
    npm run build

Before launch: set EMAIL in src/pages/Contact.jsx and replace sample ideas in src/data.js.
The host must send all routes to index.html (public/_redirects covers Netlify).

## Pricing and payments
Payments use Razorpay (UPI, Google Pay, PhonePe, cards). Without a key the site shows a test payment screen.
1. Create a Razorpay account and finish verification.
2. Copy .env.example to .env and fill in the three values.
3. Host on Vercel (the api folder runs there). Add the same values in Vercel settings.
Bookings appear in the Razorpay dashboard with the notes on each payment. Slots are not blocked automatically yet.

## Real booking
See SETUP.md for the database steps. Run supabase.sql once in Supabase.
