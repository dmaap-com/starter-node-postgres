// Runs before each deploy on Dmaap (the pre-deploy command), and by hand with `npm run migrate`.
import { pool } from './db.js';

await pool.query(`
  CREATE TABLE IF NOT EXISTS notes (
    id         serial PRIMARY KEY,
    text       text NOT NULL CHECK (length(text) BETWEEN 1 AND 500),
    created_at timestamptz NOT NULL DEFAULT now()
  )
`);
console.log('migrations done');
await pool.end();
