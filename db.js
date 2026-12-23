import pg from 'pg';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. On Dmaap, attach a Postgres database to this service.');
  process.exit(1);
}

// Dmaap sets DATABASE_URL when a database is attached to the service.
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
