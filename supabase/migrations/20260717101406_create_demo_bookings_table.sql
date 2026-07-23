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