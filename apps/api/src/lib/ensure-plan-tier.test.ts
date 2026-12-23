import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { planTierMigrationSql } from './plan-tier-migration.js';

describe('plan tier migration', () => {
  it('grandfathers existing users as premium and defaults future rows to free', () => {
    const statements = planTierMigrationSql(false);
    assert.equal(statements.length, 2);
    assert.match(statements[0], /ADD COLUMN plan_tier TEXT NOT NULL DEFAULT 'premium'/);
    assert.match(statements[0], /CHECK \(plan_tier IN \('free', 'premium'\)\)/);
    assert.match(statements[1], /ALTER COLUMN plan_tier SET DEFAULT 'free'/);
  });

  it('does nothing when plan_tier already exists', () => {
    assert.deepEqual(planTierMigrationSql(true), []);
  });
});
