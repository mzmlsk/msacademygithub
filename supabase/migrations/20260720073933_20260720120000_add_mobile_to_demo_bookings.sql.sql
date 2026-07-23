/*
# Add mobile column to demo_bookings

1. Context
- The hero demo-booking form is being upgraded to a premium layout that
  collects a mobile number alongside the existing fields.
- The table currently stores: student_name, parent_email, country, grade,
  subject, status, created_at.

2. Changes
- Add nullable column `mobile` (text) to demo_bookings. Nullable because
  existing rows do not have it and the form may make it optional.

3. Security impact
- The existing INSERT policy `public_insert_demo_bookings` validates
  student_name, parent_email, country, grade, subject. The new `mobile`
  column is not required by the policy, so existing inserts keep working.

4. Notes
- Idempotent via DO block column existence check.
*/

ALTER TABLE demo_bookings
  ADD COLUMN IF NOT EXISTS mobile text;
