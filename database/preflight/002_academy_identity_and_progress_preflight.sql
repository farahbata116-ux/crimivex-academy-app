-- CRIMIVEX Academy migration 002 preflight
-- READ-ONLY: run this on the intended isolated Neon branch before applying
-- database/migrations/002_academy_identity_and_progress.sql.
-- This script intentionally creates, alters, or inserts nothing.

DO $preflight$
DECLARE
  user_table regclass;
  user_id_type text;
BEGIN
  user_table := to_regclass('neon_auth."user"');

  IF user_table IS NULL THEN
    RAISE EXCEPTION
      'STOP: neon_auth."user" does not exist on this database branch. Enable/configure the intended authentication provider or revise migration 002 before proceeding.';
  END IF;

  SELECT format_type(a.atttypid, a.atttypmod)
    INTO user_id_type
  FROM pg_attribute a
  WHERE a.attrelid = user_table
    AND a.attname = 'id'
    AND a.attnum > 0
    AND NOT a.attisdropped;

  IF user_id_type IS NULL THEN
    RAISE EXCEPTION
      'STOP: neon_auth."user" exists but has no readable id column. Inspect the provider schema; do not apply migration 002.';
  END IF;

  IF user_id_type <> 'uuid' THEN
    RAISE EXCEPTION
      'STOP: migration 002 expects neon_auth."user".id to be uuid, but found %. Revise the migration to match the verified provider schema.', user_id_type;
  END IF;

  IF to_regprocedure('gen_random_uuid()') IS NULL THEN
    RAISE EXCEPTION
      'STOP: gen_random_uuid() is unavailable. Confirm the supported PostgreSQL version/function before applying migration 002.';
  END IF;

  RAISE NOTICE
    'PASS: neon_auth."user" exists, id is uuid, and gen_random_uuid() is available. This is only a schema preflight; review all remaining migration dependencies and test on a disposable branch.';
END
$preflight$;
