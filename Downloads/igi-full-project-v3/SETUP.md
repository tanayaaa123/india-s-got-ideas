# Real booking: setup
1. Copy every file here into your project, same folders. Replace when asked.
2. Supabase (free): create a project, open SQL Editor, paste supabase.sql, Run.
3. In Vercel > Settings > Environment Variables add the values from .env.example:
   SUPABASE_URL and SUPABASE_SERVICE_KEY (Supabase > Project settings > API; use the service_role key, keep it secret).
   SITE_URL = your live address. Redeploy.
4. Without Razorpay keys, keep ALLOW_TEST_PAYMENTS=true: you can test the whole flow and no money moves.
   When Razorpay is ready, add its keys and DELETE ALLOW_TEST_PAYMENTS.
5. Emails are optional: add RESEND_API_KEY and MAIL_FROM (from resend.com).

## Already have the bookings table?
The pricing page now has several offerings. Run this once in the Supabase SQL Editor before you deploy (old bookings count as 'Validate your idea'):
   alter table bookings add column service text not null default 'validate';
Prices live in src/services.js. The server reads the same file, so the amount charged always matches the card.
