import pg from 'pg';

const { Pool } = pg;
let sharedPool;

function required(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    const error = new Error('Database configuration is unavailable');
    error.code = 'DATABASE_NOT_CONFIGURED';
    throw error;
  }
  return value;
}

export function query(text, values) {
  sharedPool ??= createPool();
  return sharedPool.query(text, values);
}

export function connect() {
  sharedPool ??= createPool();
  return sharedPool.connect();
}

export async function closePool() {
  if (sharedPool) {
    await sharedPool.end();
    sharedPool = undefined;
  }
}

export function createPool() {
  const sslMode = process.env.PGSSLMODE ?? 'disable';
  if (!['disable', 'require'].includes(sslMode)) {
    throw new Error('PGSSLMODE must be disable or require');
  }

  return new Pool({
    host: process.env.PGHOST ?? '127.0.0.1',
    port: Number.parseInt(process.env.PGPORT ?? '5432', 10),
    database: required('PGDATABASE'),
    user: required('PGUSER'),
    password: required('PGPASSWORD'),
    ssl: sslMode === 'require' ? { rejectUnauthorized: true } : false,
    application_name: 'live-in-peace-api',
  });
}
