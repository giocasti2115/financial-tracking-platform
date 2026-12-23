import { query } from './db.js';
import { planTierMigrationSql } from './plan-tier-migration.js';

export async function ensurePlanTierColumn() {
  const existing = await query<{ exists: boolean }>(
    `SELECT EXISTS (
       SELECT 1
       FROM information_schema.columns
       WHERE table_schema = 'public'
         AND table_name = 'users'
         AND column_name = 'plan_tier'
     ) AS exists`
  );

  const statements = planTierMigrationSql(Boolean(existing.rows[0]?.exists));
  for (const statement of statements) {
    await query(statement);
  }
}
