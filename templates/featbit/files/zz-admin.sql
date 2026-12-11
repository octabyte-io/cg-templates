-- Cloudgate: replaces FeatBit's seeded sign-in (test@featbit.com / 123456) with
-- the admin email given at setup and the password Cloudgate generated. Runs once,
-- after FeatBit's own schema scripts (v*.sql), when the database is first made.
-- The hash is ASP.NET Core Identity's v3 format (PBKDF2-HMAC-SHA256, 10000
-- rounds, 16-byte salt), which FeatBit's PasswordHasher<User> checks.
\connect featbit
\getenv admin_email FEATBIT_ADMIN_EMAIL
\getenv admin_password FEATBIT_ADMIN_PASSWORD

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE FUNCTION pg_temp.aspnet_identity_hash(pw text) RETURNS text AS $$
DECLARE
    pw_bytes bytea := convert_to(pw, 'UTF8');
    salt     bytea := gen_random_bytes(16);
    u        bytea;
    t        bytea;
    i        int;
    k        int;
BEGIN
    u := hmac(salt || '\x00000001'::bytea, pw_bytes, 'sha256');
    t := u;
    FOR i IN 2..10000 LOOP
        u := hmac(u, pw_bytes, 'sha256');
        FOR k IN 0..31 LOOP
            t := set_byte(t, k, get_byte(t, k) # get_byte(u, k));
        END LOOP;
    END LOOP;
    RETURN replace(encode('\x01000000010000271000000010'::bytea || salt || t, 'base64'), E'\n', '');
END
$$ LANGUAGE plpgsql;

UPDATE users
SET email = :'admin_email',
    password = pg_temp.aspnet_identity_hash(:'admin_password'),
    updated_at = CURRENT_TIMESTAMP
WHERE email = 'test@featbit.com';

DROP EXTENSION pgcrypto;
