/*
# Create demo_bookings table (single-tenant, no auth)

1. New Tables
- `demo_bookings` — stores free demo class requests submitted from the Hero booking form.
  - `id` (uuid, primary key)
  - `student_name` (text, not null) — the child/parent full name
  - `parent_email` (text, not null) — contact email
  - `mobile` (text, nullable) — optional phone number
  - `country` (text, not null) — country of residence
  - `grade` (text, not null) — selected grade band (e.g. "Grade 6–8")
  - `subject` (text, not null) — primary subject of interest
  - `created_at` (timestamptz, default now()) — submission time

2. Security
- Enable RLS on `demo_bookings`.
- Allow anon + authenticated INSERT only (the public booking form needs to submit
  without signing in). No SELECT/UPDATE/DELETE is granted to anon/authenticated,
  so submissions cannot be enumerated or tampered with from the client.

3. Notes
- No `user_id` column — this is a no-auth single-tenant landing page; every
  submission is a public lead, not owned by a signed-in user.
- The Hero form inserts { student_name, parent_email, mobile, country, grade,
  subject }. The `created_at` column is defaulted by the database.
*/

CREATE TABLE IF NOT EXISTS demo_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  parent_email text NOT NULL,
  mobile text,
  country text NOT NULL,
  grade text NOT NULL,
  subject text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE demo_bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_demo_bookings" ON demo_bookings;
CREATE POLICY "anon_insert_demo_bookings" ON demo_bookings
  FOR INSERT TO anon, authenticated WITH CHECK (true);
