-- ============================================================
-- 005_admin_last_logout.sql
-- Track when an admin last signed out
-- ============================================================

ALTER TABLE admins
  ADD COLUMN last_logout_at TIMESTAMP NULL AFTER token_version;