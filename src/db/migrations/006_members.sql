-- ============================================================
-- 006_members.sql
-- Members (library users) — separate from admins
-- ============================================================

CREATE TABLE IF NOT EXISTS members (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  code          VARCHAR(20)  NOT NULL,          -- e.g. "MB-0001"
  full_name     VARCHAR(190) NOT NULL,
  email         VARCHAR(190) NOT NULL,
  phone         VARCHAR(40)  NULL,
  department    VARCHAR(120) NULL,              -- e.g. "Computer Science"
  year_of_study VARCHAR(20)  NULL,              -- e.g. "Year 2"
  student_id    VARCHAR(60)  NULL,
  status        VARCHAR(20)  NOT NULL DEFAULT 'active',  -- active / suspended
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_members_code (code),
  UNIQUE KEY uq_members_email (email),
  KEY idx_members_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;