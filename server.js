import http from 'node:http';
import { pool } from './db.js';

const port = Number(process.env.PORT) || 3000;

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

async function readJson(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10_000) throw new Error('body too large');
  }
  return JSON.parse(raw || '{}');
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  try {
    if (req.method === 'GET' && pathname === '/') {
      return send(res, 200, {
        message: 'Node.js and Postgres on Dmaap',
        routes: ['GET /notes', 'POST /notes {"text": "..."}', 'GET /health'],
      });
    }
    if (req.method === 'GET' && pathname === '/health') {
      await pool.query('SELECT 1');
      return send(res, 200, { status: 'ok', database: 'ok' });
    }
    if (req.method === 'GET' && pathname === '/notes') {
      const { rows } = await pool.query('SELECT id, text, created_at FROM notes ORDER BY id DESC LIMIT 50');
      return send(res, 200, rows);
    }
    if (req.method === 'POST' && pathname === '/notes') {
      const { text } = await readJson(req);
      if (typeof text !== 'string' || text.trim().length === 0 || text.length > 500) {
        return send(res, 400, { error: 'send {"text": "..."} with 1 to 500 characters' });
      }
      const { rows } = await pool.query(
        'INSERT INTO notes (text) VALUES ($1) RETURNING id, text, created_at',
        [text.trim()],
      );
      return send(res, 201, rows[0]);
    }
    send(res, 404, { error: 'not found' });
  } catch (err) {
    if (err instanceof SyntaxError) return send(res, 400, { error: 'invalid JSON' });
    console.error(err);
    send(res, 500, { error: 'server error' });
  }
});

// Listen on all addresses, on the port Dmaap gives in PORT.
server.listen(port, '0.0.0.0', () => console.log(`listening on port ${port}`));

process.on('SIGTERM', () => server.close(() => pool.end().then(() => process.exit(0))));
