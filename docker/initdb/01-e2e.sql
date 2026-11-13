-- The e2e suite resets this database on every run; dev data in
-- `chearotha.webapp` is never touched by tests.
CREATE DATABASE "chearotha.webapp_e2e" OWNER portfolio;
