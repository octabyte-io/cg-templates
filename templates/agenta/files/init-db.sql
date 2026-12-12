-- Creates Agenta's three databases on the first start of PostgreSQL, as the
-- official init-db-oss.sql does. The owner is POSTGRES_USER, so no extra role
-- or password is created.
CREATE DATABASE agenta_oss_core;
CREATE DATABASE agenta_oss_tracing;
CREATE DATABASE agenta_oss_supertokens;
