-- ============================================================
-- Visitor Management System — Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS visitor_system;
USE visitor_system;

-- ------------------------------------------------------------
-- companies
-- id is a VARCHAR slug derived from the company name
-- e.g. "First Bank" -> "first-bank"
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS companies (
  id          VARCHAR(100) PRIMARY KEY,       -- slug e.g. "first-bank"
  name        VARCHAR(255) NOT NULL UNIQUE,   -- display name e.g. "First Bank"
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- attendees
-- Created on first check-in. email is the unique identifier.
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS attendees (
  id          CHAR(36) PRIMARY KEY,           -- UUID
  email       VARCHAR(255) NOT NULL UNIQUE,
  name        VARCHAR(255) NOT NULL,
  phone       VARCHAR(30) NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- visits
-- One row per scan. company_id is NULL for the entry QR (QR 1).
-- company_id references companies.id (VARCHAR slug).
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS visits (
  id            CHAR(36) PRIMARY KEY,          -- UUID
  attendee_id   CHAR(36) NOT NULL,
  company_id    VARCHAR(100) DEFAULT NULL,     -- NULL = general entry scan
  visited_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_visit_attendee FOREIGN KEY (attendee_id) REFERENCES attendees(id),
  CONSTRAINT fk_visit_company  FOREIGN KEY (company_id)  REFERENCES companies(id)
);

-- ------------------------------------------------------------
-- Seed: 16 companies
-- ------------------------------------------------------------
INSERT IGNORE INTO companies (id, name) VALUES
  ('enclave',           'Enclave'),
  ('s-amarko',          'S-amarko Ventures and Consultancy'),
  ('first-bank',        'First Bank'),
  ('primmier-poultry',  'Primmier Poultry'),
  ('gnpc',              'GNPC'),
  ('neip',              'NEIP'),
  ('lancaster',         'Lancaster'),
  ('vesta-oil',         'Vesta Oil'),
  ('iks-cafe',          "Ik's Cafe"),
  ('lizbeth-grace',     'Lizbeth Grace Enterprise'),
  ('mba-associates',    'M.B.A Associates Chartered Accountants'),
  ('ramoth-services',   'Ramoth Services Ltd'),
  ('ghana-enterprise',  'Ghana Enterprise Agency'),
  ('twi',               'TWI'),
  ('diaswood',          'Diaswood'),
  ('suadam-ventures',   'Suadam Ventures Limited');
