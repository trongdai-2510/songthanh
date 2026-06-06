-- Safe repair patch for Song Thanh database bring-up.
-- Purpose: add DB objects required by current code/source-of-truth but missing
-- from the inspected local PostgreSQL database.
--
-- Inspected database:
--   host: 127.0.0.1
--   port: 5432
--   database: song_thanh_cms
--
-- Source-of-truth references:
--   database/ddl/song_thanh_physical_schema_v2.sql
--   docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md
--   docs/api-contract.md
--   api/migrations/202605100001_add_public_product_group_view_count_and_mpe_brand.js
--   api/src/modules/public/public.repository.ts
--
-- This file is intentionally non-destructive:
--   no DROP, TRUNCATE, DELETE, broad UPDATE, rename, or type rewrite.

BEGIN;

ALTER TABLE product_group
  ADD COLUMN IF NOT EXISTS view_count INTEGER NOT NULL DEFAULT 0;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'chk_product_group_view_count_non_negative'
      AND conrelid = 'product_group'::regclass
  ) THEN
    ALTER TABLE product_group
      ADD CONSTRAINT chk_product_group_view_count_non_negative
      CHECK (view_count >= 0);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_product_group_view_count
  ON product_group (view_count DESC, created_at DESC)
  WHERE deleted_at IS NULL;

COMMIT;
