CREATE SCHEMA IF NOT EXISTS auth AUTHORIZATION supabase_auth_admin;
CREATE SCHEMA IF NOT EXISTS extensions AUTHORIZATION supabase_auth_admin;
CREATE ROLE postgres NOLOGIN;
CREATE ROLE anon NOLOGIN NOINHERIT;
CREATE ROLE authenticated NOLOGIN NOINHERIT;
CREATE ROLE service_role NOLOGIN NOINHERIT BYPASSRLS;
CREATE ROLE authenticator LOGIN NOINHERIT PASSWORD 'integration-only';
GRANT anon, authenticated, service_role TO authenticator;
GRANT USAGE ON SCHEMA auth, public TO anon, authenticated;

-- PostgRESTがGoTrueの実JWTを所有者へ変換するためのSupabase互換claim bridge。
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$
  SELECT coalesce(
    nullif(current_setting('request.jwt.claim.sub', true), ''),
    nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub'
  )::uuid
$$;
REVOKE ALL ON FUNCTION auth.uid() FROM public;
GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated;
