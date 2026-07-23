/*
# Create demo_bookings table (public lead capture, no auth)

1. Purpose
- Stores submissions from the "Book Free Demo" form on the Hero section of the
  MS Academy Global marketing site. This is a public lead-capture form with no
  sign-in screen, so anonymous visitors must be able to INSERT their booking.

2. New Tables
- `demo_bookings`
  - `id`            uuid, primary key
  - `student_name`  text, not null — name of the student
  - `parent_email`  text, not null — parent/guardian contact email
  - `country`       text, not null — student's country
  - `grade`         text, not null — student's grade level
  - `subject`       text, not null — primary subject of interest
  - `status`        text, not null, default 'new' — booking lifecycle
                    (new / contacted / scheduled / closed)
  - `created_at`    timestamptz, default now()

3. Indexes
- `demo_bookings_created_at_idx` on `created_at` (newest-first ordering)
- `demo_bookings_status_idx` on `status` (filtering by lifecycle state)

4. Security
- RLS enabled on `demo_bookings`.
- INSERT policy is public (`TO anon, authenticated`) WITH CHECK (true) so the
  anon-key frontend can submit demo requests without signing in. The data is
  intentionally write-public for lead capture.
- SELECT / UPDATE / DELETE policies are restricted to `authenticated` only, so
  staff/dashboard users can read and manage submissions but the public cannot
  read other people's PII. The anon role has NO read access by design — this
  protects student names and parent emails submitted through the form.
*/

CREATE TABLE IF NOT EXISTS demo_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  parent_email text NOT NULL,
  country text NOT NULL,
  grade text NOT NULL,
  subject text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE demo_bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_insert_demo_bookings" ON demo_bookings;
CREATE POLICY "public_insert_demo_bookings"
ON demo_bookings FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "authenticated_select_demo_bookings" ON demo_bookings;
CREATE POLICY "authenticated_select_demo_bookings"
ON demo_bookings FOR SELECT
TO authenticated USING (true);

DROP POLICY IF EXISTS "authenticated_update_demo_bookings" ON demo_bookings;
CREATE POLICY "authenticated_update_demo_bookings"
ON demo_bookings FOR UPDATE
TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "authenticated_delete_demo_bookings" ON demo_bookings;
CREATE POLICY "authenticated_delete_demo_bookings"
ON demo_bookings FOR DELETE
TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS demo_bookings_created_at_idx ON demo_bookings (created_at DESC);
CREATE INDEX IF NOT EXISTS demo_bookings_status_idx ON demo_bookings (status);