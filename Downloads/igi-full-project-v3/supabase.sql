-- Run once in Supabase: SQL Editor > New query > paste > Run
create table bookings(
  id uuid primary key default gen_random_uuid(),
  token text unique not null,
  name text not null, email text not null, phone text not null, idea text,
  date date not null, slot text not null,
  service text not null default 'validate',   -- which offering was booked
  status text not null default 'pending',   -- pending, confirmed, cancelled
  order_id text, payment_id text, refund text,
  created_at timestamptz not null default now());
-- The database itself refuses two active bookings for the same time
create unique index one_booking_per_slot on bookings(date,slot) where status in ('pending','confirmed');
alter table bookings enable row level security; -- no public access; only our server key can read or write
