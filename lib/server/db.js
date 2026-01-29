import pkg from 'pg';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

const { Pool } = pkg;

const connectionString = process.env.DATABASE_URL || '';

const pool = new Pool({
  connectionString,
  ssl: connectionString.includes('neon') ? { rejectUnauthorized: false } : false,
});

// Initialize tables and default admin
export async function initializeIfNeeded() {
  if (!connectionString) {
    console.warn('DATABASE_URL not set — DB features will be disabled');
    return { ok: false, message: 'No DATABASE_URL' };
  }

  try {
    // create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS "users" (
        id SERIAL PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL DEFAULT 'USER',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // create media table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS "media" (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES "users"(id) ON DELETE CASCADE,
        type VARCHAR(50) NOT NULL,
        url TEXT NOT NULL,
        file_key VARCHAR(255) NOT NULL,
        duration_seconds INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Ensure admin exists
    const res = await pool.query('SELECT id FROM "users" WHERE username=$1', ['admin']);
    if (res.rowCount === 0) {
      const hashed = await bcrypt.hash('admin123', 10);
      await pool.query('INSERT INTO "users" (username, password, role) VALUES ($1,$2,$3)', ['admin', hashed, 'ADMIN']);
      console.log('Default admin created: username=admin password=admin123');
    }

    return { ok: true };
  } catch (err) {
    console.error('initializeIfNeeded error', err);
    return { ok: false, message: err.message };
  }
}

export async function getAllMedia() {
  if (!connectionString) throw new Error('No DB configured');
  const r = await pool.query('SELECT id, user_id, type, url, file_key, duration_seconds, created_at FROM "media" ORDER BY created_at DESC');
  return r.rows;
}

export async function insertMedia({ userId, type, url, fileKey, durationSeconds }) {
  if (!connectionString) throw new Error('No DB configured');
  const r = await pool.query(
    'INSERT INTO "media" (user_id, type, url, file_key, duration_seconds) VALUES ($1,$2,$3,$4,$5) RETURNING *',
    [userId, type, url, fileKey, durationSeconds]
  );
  return r.rows[0];
}

export async function findUserByUsername(username) {
  if (!connectionString) throw new Error('No DB configured');
  const r = await pool.query('SELECT id, username, password, role FROM "users" WHERE username=$1', [username]);
  return r.rows[0];
}

export async function deleteMedia(id) {
  if (!connectionString) throw new Error('No DB configured');
  const r = await pool.query('DELETE FROM "media" WHERE id=$1 RETURNING id', [id]);
  return r.rowCount > 0;
}

export async function findUserById(id) {
  if (!connectionString) throw new Error('No DB configured');
  const r = await pool.query('SELECT id, username, role FROM "users" WHERE id=$1', [id]);
  return r.rows[0];
}

export default pool;
