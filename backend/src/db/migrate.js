import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createPool } from './pool.js';

const direction = process.argv[2];
if (!['up', 'down'].includes(direction)) {
  throw new Error('Usage: npm run db:migrate | npm run db:rollback');
}

const migrations = [
  {
    name: '001_submission_tables',
    up: '../../../database/migrations/001_submission_tables.up.sql',
    down: '../../../database/migrations/001_submission_tables.down.sql',
  },
  {
    name: '002_submission_attachments',
    up: '../../../database/migrations/002_submission_attachments.up.sql',
    down: '../../../database/migrations/002_submission_attachments.down.sql',
  },
  {
    name: '003_notification_outbox',
    up: '../../../database/migrations/003_notification_outbox.up.sql',
    down: '../../../database/migrations/003_notification_outbox.down.sql',
  },
];
const pool = createPool();

try {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version TEXT PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `);

    const applied = await client.query('SELECT version FROM schema_migrations');
    if (direction === 'up') {
      for (const migration of migrations) {
        if (applied.rows.some(row => row.version === migration.name)) continue;
        const migrationUrl = new URL(migration.up, import.meta.url);
        await client.query(await readFile(fileURLToPath(migrationUrl), 'utf8'));
        await client.query('INSERT INTO schema_migrations (version) VALUES ($1)', [migration.name]);
      }
    } else {
      const latest = [...migrations].reverse().find(migration =>
        applied.rows.some(row => row.version === migration.name));
      if (!latest) throw new Error('No known applied migration to roll back');
      const migrationUrl = new URL(latest.down, import.meta.url);
      await client.query(await readFile(fileURLToPath(migrationUrl), 'utf8'));
      await client.query('DELETE FROM schema_migrations WHERE version = $1', [latest.name]);
    }
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
} finally {
  await pool.end();
}
