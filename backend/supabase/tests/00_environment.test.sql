BEGIN;
SELECT plan(3);
SELECT ok(current_database() IS NOT NULL, 'Postgres is reachable');
SELECT ok(EXISTS (SELECT 1 FROM pg_namespace WHERE nspname='auth'), 'Supabase auth schema exists');
SELECT ok(EXISTS (SELECT 1 FROM pg_namespace WHERE nspname='storage'), 'Supabase storage schema exists');
SELECT * FROM finish();
ROLLBACK;
