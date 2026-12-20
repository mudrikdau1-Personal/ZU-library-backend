-- ============================================================
-- _schema_migrations.sql
-- Tracks which migrations have been applied.
-- ============================================================

CREATE TABLE IF NOT EXISTS schema_migrations (
  name       VARCHAR(200) NOT NULL,
  applied_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;