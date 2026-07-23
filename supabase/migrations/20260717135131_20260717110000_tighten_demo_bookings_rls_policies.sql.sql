/*
# Tighten RLS policies on demo_bookings

1. Context
- `demo_bookings` is a public lead-capture table for the "Book Free Demo"
  form on the MS Academy Global marketing site. The app has NO sign-in
  screen, so the frontend always connects with the anon key.
- A security scan flagged three policies whose USING / WITH CHECK clauses
  are always `true`, which bypasses row-level security:
    - `public_insert_demo_bookings`      (INSERT, WITH CHECK true)
    - `authenticated_update_demo_bookings` (UPDATE, USING true + WITH CHECK true)
    - `authenticated_delete_demo_bookings` (DELETE, USING true)

2. Changes
- INSERT policy `public_insert_demo_bookings` is replaced with a version
  whose WITH CHECK validates that every required lead-capture field is
  present and non-empty, and that `parent_email` matches a basic email
  pattern. The public form still works (it always sends these fields),
  but arbitrary / garbage / oversized rows are rejected at the database
  boundary instead of being accepted unconditionally.
- UPDATE policy `authenticated_update_demo_bookings` is DROPPED with no
  replacement. There is no per-row ownership column on this table and no
  authenticated client code in the app, so a blanket `USING (true)` UPDATE
  policy would let any future authenticated user modify every booking.
  Staff manage bookings through the Supabase dashboard, which uses the
  service role that bypasses RLS, so removing the policy breaks nothing.
- DELETE policy `authenticated_delete_demo_bookings` is DROPPED with no
  replacement, for the same reason as UPDATE.
- SELECT policy `authenticated_select_demo_bookings` is left unchanged
  (staff read access; not flagged).

3. Security impact
- anon can now ONLY insert well-formed lead-capture rows, nothing else.
- No role (anon or authenticated) can UPDATE or DELETE bookings through
  the Postgres API / anon key. Only the service role (dashboard) can.
- The public demo form continues to submit successfully.

4. Notes
- The frontend insert (components/Hero.tsx) sends exactly: student_name,
  parent_email, country, grade, subject — all validated by the new
  WITH CHECK. status and created_at use their column defaults.
- Idempotent: policies are dropped before recreate.
*/

-- INSERT: public, but validate required fields + email format
DROP POLICY IF EXISTS "public_insert_demo_bookings" ON demo_bookings;
CREATE POLICY "public_insert_demo_bookings"
ON demo_bookings FOR INSERT
TO anon, authenticated
WITH CHECK (
  student_name IS NOT NULL AND length(btrim(student_name)) BETWEEN 1 AND 200
  AND parent_email IS NOT NULL AND parent_email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND country IS NOT NULL AND length(btrim(country)) BETWEEN 1 AND 120
  AND grade IS NOT NULL AND length(btrim(grade)) BETWEEN 1 AND 60
  AND subject IS NOT NULL AND length(btrim(subject)) BETWEEN 1 AND 120
);

-- UPDATE: drop unrestricted policy. No replacement — no authenticated
-- client code exists; staff use the dashboard (service role bypasses RLS).
DROP POLICY IF EXISTS "authenticated_update_demo_bookings" ON demo_bookings;

-- DELETE: drop unrestricted policy. No replacement — same rationale.
DROP POLICY IF EXISTS "authenticated_delete_demo_bookings" ON demo_bookings;
