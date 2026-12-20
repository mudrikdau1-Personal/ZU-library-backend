-- ============================================================
-- 001_init.sql
-- Zanzibar University Digital Library — initial schema
-- ============================================================

-- ---------- ADMIN USERS ----------
CREATE TABLE IF NOT EXISTS admins (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email         VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name          VARCHAR(120) NOT NULL DEFAULT 'Library Admin',
  role          VARCHAR(32)  NOT NULL DEFAULT 'admin',
  avatar        MEDIUMTEXT   NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_admins_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- CATEGORIES ----------
CREATE TABLE IF NOT EXISTS categories (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug       VARCHAR(80)  NOT NULL,
  label_en   VARCHAR(120) NOT NULL,
  label_sw   VARCHAR(120) NULL,
  icon       VARCHAR(60)  NULL,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_categories_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- BOOKS ----------
CREATE TABLE IF NOT EXISTS books (
  id               INT UNSIGNED NOT NULL AUTO_INCREMENT,
  code             VARCHAR(20)  NOT NULL,          -- e.g. "BK-001"
  title            VARCHAR(255) NOT NULL,
  author           VARCHAR(255) NOT NULL,
  category_slug    VARCHAR(80)  NULL,
  publisher        VARCHAR(255) NULL,
  year             SMALLINT     NULL,
  isbn             VARCHAR(40)  NULL,
  pages            INT UNSIGNED NULL,
  edition          VARCHAR(60)  NULL,
  editor           VARCHAR(255) NULL,
  language         VARCHAR(60)  NULL DEFAULT 'English',
  total_copies     INT UNSIGNED NOT NULL DEFAULT 1,
  available_copies INT UNSIGNED NOT NULL DEFAULT 1,
  summary          TEXT         NULL,
  keywords         JSON         NULL,
  subjects         JSON         NULL,
  cover            MEDIUMTEXT   NULL,              -- base64 or URL
  created_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_books_code (code),
  KEY idx_books_category (category_slug),
  KEY idx_books_title (title),
  CONSTRAINT fk_books_category
    FOREIGN KEY (category_slug) REFERENCES categories(slug)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- CONTACT MESSAGES ----------
CREATE TABLE IF NOT EXISTS messages (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name        VARCHAR(190) NOT NULL,
  email       VARCHAR(190) NOT NULL,
  subject     VARCHAR(255) NULL,
  body        TEXT         NOT NULL,
  is_read     TINYINT(1)   NOT NULL DEFAULT 0,
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_messages_read (is_read),
  KEY idx_messages_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;