-- ============================================================
-- 002_settings.sql
-- Add settings JSON + token_version to admins
-- ============================================================

ALTER TABLE admins
  ADD COLUMN settings JSON NULL AFTER avatar,
  ADD COLUMN token_version INT UNSIGNED NOT NULL DEFAULT 0 AFTER settings;