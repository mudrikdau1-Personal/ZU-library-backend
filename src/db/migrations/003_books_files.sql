-- ============================================================
-- 003_books_files.sql
-- Add Cloudinary file fields to books
-- ============================================================

ALTER TABLE books
  ADD COLUMN file_url VARCHAR(500) NULL AFTER cover;

ALTER TABLE books
  ADD COLUMN file_public_id VARCHAR(255) NULL AFTER file_url;