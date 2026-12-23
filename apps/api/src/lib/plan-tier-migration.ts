export const ADD_PLAN_TIER_COLUMN = `
ALTER TABLE users
  ADD COLUMN plan_tier TEXT NOT NULL DEFAULT 'premium'
  CHECK (plan_tier IN ('free', 'premium'))`;

export const SET_PLAN_TIER_DEFAULT_FREE = `
ALTER TABLE users
  ALTER COLUMN plan_tier SET DEFAULT 'free'`;

export function planTierMigrationSql(columnExists: boolean): string[] {
  if (columnExists) return [];
  return [ADD_PLAN_TIER_COLUMN, SET_PLAN_TIER_DEFAULT_FREE];
}
